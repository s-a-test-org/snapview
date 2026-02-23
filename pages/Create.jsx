import BottomNav from "../components/BottomNav";
import { Button, Card, CardBody, Chip, Image, Modal, ModalBody, ModalContent, ModalFooter, ModalHeader, Progress, Select, SelectItem, Slider, Textarea } from "@heroui/react";
import React, { useState } from "react";

export default function Create() {
    const [uploadProgress, setUploadProgress] = useState(0);
    const [isCropOpen, setIsCropOpen] = useState(false);
    const [imagePreview, setImagePreview] = useState("");
    const [caption, setCaption] = useState("");
    const [visibility, setVisibility] = useState("public");
    const [tags, setTags] = useState(["#travel", "#sunset"]);
    const removeTag = (idx) => setTags((prev) => prev.filter((_, i) => i !== idx));
  return (
   <div className="bg-[var(--color-background)] text-[var(--color-text)] min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-4 flex flex-col gap-6">
          <section>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="space-y-4 p-4">
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-background)] border border-[var(--color-border)] flex items-center justify-center">
      {imagePreview ? (
      <Image src={imagePreview} alt="preview" className="w-full h-full object-cover" removeWrapper />
      ) : (
      <p className="text-sm text-[var(--color-text)]/70">Upload an image to start</p>
      )}
      </div>
      <div className="flex flex-wrap gap-2">
      <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={() => setImagePreview("https://picsum.photos/seed/upload/900/600")}>Upload</Button>
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setIsCropOpen(true)}>Crop</Button>
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]">Filter</Button>
      </div>
      <div className="space-y-2">
      <span className="text-xs text-[var(--color-text)]/80">Adjust brightness</span>
      <Slider aria-label="Brightness" defaultValue={60} className="max-w-sm" />
      </div>
      <div className="space-y-2">
      <span className="text-xs text-[var(--color-text)]/80">Upload progress</span>
      <Progress value={uploadProgress} aria-label="Upload progress" className="max-w-sm" classNames={{indicator: "bg-[var(--color-primary)]"}} />
      <div className="flex gap-2">
      <Button className="rounded-xl bg-[var(--color-secondary)] text-white" onPress={() => setUploadProgress(Math.min(uploadProgress + 10, 100))}>Upload</Button>
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setUploadProgress(0)}>Reset</Button>
      </div>
      </div>
      </CardBody>
      </Card>

      <Card className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)]">
      <CardBody className="space-y-3 p-4">
      <h3 className="text-lg font-semibold text-[var(--color-text)]">Tips</h3>
      <ul className="list-disc pl-5 space-y-2">
      <li className="text-sm text-[var(--color-text)]/85">Use high-resolution images for best results.</li>
      <li className="text-sm text-[var(--color-text)]/85">Try different filters to set the mood.</li>
      <li className="text-sm text-[var(--color-text)]/85">Crop to highlight the subject.</li>
      </ul>
      </CardBody>
      </Card>
      </div>

      <Modal isOpen={isCropOpen} onClose={() => setIsCropOpen(false)} classNames={{ base: "bg-[var(--color-background)] text-[var(--color-text)] rounded-2xl", backdrop: "bg-[var(--color-background)]/50" }}>
      <ModalContent>
      <ModalHeader>Crop Image</ModalHeader>
      <ModalBody>
      <div className="aspect-[4/3] rounded-xl overflow-hidden bg-[var(--color-surface)] border border-[var(--color-border)]" />
      <Slider aria-label="Zoom" defaultValue={50} className="max-w-sm" />
      </ModalBody>
      <ModalFooter>
      <Button className="rounded-xl bg-[var(--color-background)] border border-[var(--color-border)] text-[var(--color-text)]" onPress={() => setIsCropOpen(false)}>Cancel</Button>
      <Button className="rounded-xl bg-[var(--color-primary)] text-white" onPress={() => setIsCropOpen(false)}>Apply</Button>
      </ModalFooter>
      </ModalContent>
      </Modal>
      </section>
  <section className="rounded-2xl bg-[var(--color-surface)] border border-[var(--color-border)] p-4">
      <div className="space-y-4">
      <Textarea
      label="Caption"
      labelPlacement="outside"
      placeholder="Write something about your post..."
      value={caption}
      onValueChange={setCaption}
      classNames={{
      base: "w-full",
      inputWrapper: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl",
      input: "text-[var(--color-text)] placeholder:text-[var(--color-text)]/70",
      label: "text-[var(--color-text)]",
      }}
      />

      <div className="flex flex-wrap items-end gap-3">
      <Select
      label="Visibility"
      selectedKeys={visibility ? [visibility] : []}
      onSelectionChange={(keys) => setVisibility(Array.from(keys)[0] || "")}
      classNames={{
      trigger: "bg-[var(--color-background)] border border-[var(--color-border)] rounded-xl h-12",
      label: "text-[var(--color-text)]",
      popoverContent: "bg-[var(--color-surface)] text-[var(--color-text)] rounded-xl",
      }}
      >
      <SelectItem key="public">Public</SelectItem>
      <SelectItem key="followers">Followers</SelectItem>
      <SelectItem key="private">Private</SelectItem>
      </Select>
      <Button className="rounded-xl bg-[var(--color-secondary)] text-white" onPress={() => (caption.trim() ? setTags([...tags, "#new"]) : null)}>Add Tag</Button>
      </div>

      <div className="flex flex-wrap gap-2">
      {tags.map((tag, idx) => (
      <Chip key={idx} onClose={() => removeTag(idx)} variant="flat" className="rounded-xl bg-[var(--color-primary)]/15 text-[var(--color-primary)]">{tag}</Chip>
      ))}
      </div>

      <div className="flex justify-end">
      <Button className="rounded-xl bg-[var(--color-primary)] text-white px-6">Post</Button>
      </div>
      </div>
      </section>
  <section>
      <BottomNav />
      </section>
      </div>
    </div>
  );
}
