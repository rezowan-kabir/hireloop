 "use client";

import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { toast } from "@/components/ui/toast";
import { deleteJob, type JobPost } from "@/lib/api/jobs";

type DeleteJobDialogProps = {
  job: JobPost | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: (id: string) => void;
};

export default function DeleteJobDialog({
  job,
  open,
  onOpenChange,
  onDeleted,
}: DeleteJobDialogProps) {
  const [isDeleting, setIsDeleting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  function handleOpenChange(nextOpen: boolean) {
    if (isDeleting) return;

    if (!nextOpen) setError(null);
    onOpenChange(nextOpen);
  }

  async function handleDelete() {
    if (!job) return;

    setIsDeleting(true);
    setError(null);

    try {
      await deleteJob(job.id);
      toast.add({
        title: "Job deleted",
        description: `${job.jobTitle} has been deleted successfully.`,
        type: "success",
      });
      onDeleted(job.id);
      onOpenChange(false);
    } catch (deleteError) {
      setError(
        deleteError instanceof Error
          ? deleteError.message
          : "Unable to delete this job. Please try again.",
      );
    } finally {
      setIsDeleting(false);
    }
  }

  return (
    <AlertDialog open={open} onOpenChange={handleOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete this job post?</AlertDialogTitle>
          <AlertDialogDescription>
            {job ? (
              <>
                <span className="font-medium text-foreground">
                  {job.jobTitle}
                </span>{" "}
                at {job.companyName} will be removed permanently. This can&apos;t
                be undone.
              </>
            ) : (
              "This action can't be undone."
            )}
          </AlertDialogDescription>
        </AlertDialogHeader>
        {error ? (
          <p className="text-sm text-red-400" role="alert">
            {error}
          </p>
        ) : null}
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>Cancel</AlertDialogCancel>
          <AlertDialogAction
            disabled={isDeleting || !job}
            onClick={handleDelete}
            className="bg-destructive text-white hover:bg-destructive/90"
          >
            {isDeleting ? "Deleting..." : "Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
