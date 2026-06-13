"use client";

import JSZip from "jszip";
import { Download, FileCode2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import type { BuildArtifacts, FrontendFile } from "@/types/buildos";

const tabs = [
  ["requirements", "Requirements"],
  ["features", "Features"],
  ["userStories", "Stories"],
  ["databaseSchema", "Schema"],
  ["userFlows", "Flows"],
  ["wireframes", "Wireframes"],
  ["designSystem", "Design"],
  ["screenSpecs", "Screens"],
  ["frontendCode", "Code"]
] as const;

function ListArtifact({ items }: { items: string[] }) {
  return (
    <ul className="space-y-3">
      {items.map((item, index) => (
        <li key={`${item}-${index}`} className="rounded-md border bg-background p-4 text-sm leading-6">
          {item}
        </li>
      ))}
    </ul>
  );
}

function CodeFiles({ files }: { files: FrontendFile[] }) {
  return (
    <div className="grid gap-4 lg:grid-cols-[280px_1fr]">
      <div className="space-y-2">
        {files.map((file) => (
          <div key={file.path} className="flex items-center gap-2 rounded-md border bg-background p-3 text-sm">
            <FileCode2 className="h-4 w-4 text-primary" />
            <span className="truncate">{file.path}</span>
          </div>
        ))}
      </div>
      <div className="space-y-4">
        {files.map((file) => (
          <section key={file.path} className="overflow-hidden rounded-md border bg-background">
            <div className="flex items-center justify-between border-b px-4 py-2 text-sm font-medium">
              <span>{file.path}</span>
              <span className="text-muted-foreground">{file.language}</span>
            </div>
            <pre className="max-h-96 overflow-auto p-4 text-xs leading-5">
              <code>{file.content}</code>
            </pre>
          </section>
        ))}
      </div>
    </div>
  );
}

export function ArtifactWorkspace({
  artifacts,
  projectName
}: {
  artifacts: BuildArtifacts;
  projectName: string;
}) {
  async function downloadZip() {
    const zip = new JSZip();
    artifacts.frontendCode.forEach((file) => zip.file(file.path, file.content));
    zip.file("buildos-artifacts.json", JSON.stringify(artifacts, null, 2));
    const blob = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = `${projectName.toLowerCase().replace(/[^a-z0-9]+/g, "-") || "buildos-project"}.zip`;
    anchor.click();
    URL.revokeObjectURL(url);
  }

  return (
    <Card>
      <CardHeader className="flex gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <CardTitle>Generation workspace</CardTitle>
          <CardDescription>Review every generated artifact and export the frontend starter.</CardDescription>
        </div>
        <Button onClick={downloadZip}>
          <Download className="mr-2 h-4 w-4" />
          Download ZIP
        </Button>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="requirements">
          <TabsList>
            {tabs.map(([value, label]) => (
              <TabsTrigger key={value} value={value}>
                {label}
              </TabsTrigger>
            ))}
          </TabsList>
          <TabsContent value="requirements">
            <ListArtifact items={artifacts.requirements} />
          </TabsContent>
          <TabsContent value="features">
            <ListArtifact items={artifacts.features} />
          </TabsContent>
          <TabsContent value="userStories">
            <ListArtifact items={artifacts.userStories} />
          </TabsContent>
          <TabsContent value="databaseSchema">
            <pre className="overflow-auto rounded-md border bg-background p-4 text-sm leading-6">
              <code>{artifacts.databaseSchema}</code>
            </pre>
          </TabsContent>
          <TabsContent value="userFlows">
            <ListArtifact items={artifacts.userFlows} />
          </TabsContent>
          <TabsContent value="wireframes">
            <ListArtifact items={artifacts.wireframes} />
          </TabsContent>
          <TabsContent value="designSystem">
            <div className="rounded-md border bg-background p-4 text-sm leading-6">{artifacts.designSystem}</div>
          </TabsContent>
          <TabsContent value="screenSpecs">
            <ListArtifact items={artifacts.screenSpecs} />
          </TabsContent>
          <TabsContent value="frontendCode">
            <CodeFiles files={artifacts.frontendCode} />
          </TabsContent>
        </Tabs>
      </CardContent>
    </Card>
  );
}
