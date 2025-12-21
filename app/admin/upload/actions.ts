'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function uploadProject(formData: FormData) {
  const supabase = createClient()

  const image = formData.get('image') as File
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const project_url = formData.get('project_url') as string
  const tags = formData.get('tags') as string

  if (!image) {
    // TODO: handle error
    console.error('No image provided')
    return
  }

  // upload image to supabase storage
  const { data: imageData, error: imageError } = await supabase.storage
    .from('projects')
    .upload(`${Date.now()}-${image.name}`, image)

  if (imageError) {
    // TODO: handle error
    console.error(imageError)
    return
  }

  // get public url of the image
  const { data: publicUrlData } = supabase.storage
    .from('projects')
    .getPublicUrl(imageData.path)

  const publicUrl = publicUrlData.publicUrl

  // insert project data into the database
  const { error: insertError } = await supabase.from('projects').insert([
    {
      title,
      description,
      project_url,
      tags: (tags as string).split(',').map((tag) => tag.trim()),
      image_url: publicUrl,
    },
  ])

  if (insertError) {
    // TODO: handle error
    console.error(insertError)
    return
  }

  revalidatePath('/portfolio')
  redirect('/portfolio')
}
