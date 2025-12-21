import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { uploadProject } from "./actions";

export default function AdminUploadPage() {
  return (
    <div className="flex justify-center items-center min-h-screen py-10">
      <Card className="w-full max-w-2xl">
        <CardHeader>
          <CardTitle className="text-2xl">Upload New Project</CardTitle>
          <CardDescription>
            Fill out the form below to add a new project to your portfolio.
          </CardDescription>
        </CardHeader>
        <form>
          <CardContent className="grid gap-4">
            <div className="grid gap-2">
              <Label htmlFor="title">Title</Label>
              <Input
                id="title"
                name="title"
                placeholder="Project Title"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                name="description"
                placeholder="Project Description"
                required
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="project_url">Project URL</Label>
              <Input
                id="project_url"
                name="project_url"
                placeholder="https://example.com"
              />
            </div>
            <div className="grid gap-2">
              <Label htmlFor="tags">Tags</Label>
              <Input
                id="tags"
                name="tags"
                placeholder="Next.js, TypeScript, AI"
              />
              <p className="text-sm text-muted-foreground">
                Comma-separated tags.
              </p>
            </div>
            <div className="grid gap-2">
              <Label htmlFor="image">Image</Label>
              <Input id="image" name="image" type="file" required />
            </div>
          </CardContent>
          <CardFooter>
            <Button formAction={uploadProject} className="w-full">
              Upload Project
            </Button>
          </CardFooter>
        </form>
      </Card>
    </div>
  );
}
