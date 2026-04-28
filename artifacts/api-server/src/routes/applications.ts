import { Router, type IRouter } from "express";
import { desc, eq } from "drizzle-orm";
import { db, applicationsTable } from "@workspace/db";
import {
  SubmitApplicationBody,
  ListApplicationsResponse,
  ListApplicationsResponseItem,
  UpdateApplicationStatusBody,
} from "@workspace/api-zod";
import { sendApprovalEmail } from "../email.js";

const router: IRouter = Router();

router.get("/applications", async (req, res): Promise<void> => {
  const applications = await db
    .select()
    .from(applicationsTable)
    .orderBy(desc(applicationsTable.submittedAt));

  res.json(ListApplicationsResponse.parse(applications));
});

router.post("/applications", async (req, res): Promise<void> => {
  const parsed = SubmitApplicationBody.safeParse(req.body);
  if (!parsed.success) {
    req.log.warn({ errors: parsed.error.message }, "Invalid application body");
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const data = parsed.data;

  const [application] = await db
    .insert(applicationsTable)
    .values({
      firstName: data.firstName,
      lastName: data.lastName,
      email: data.email,
      mobile: data.mobile,
      country: data.country,
      roleDescription: data.roleDescription,
      wantHelpWith: data.wantHelpWith,
      stressScore: data.stressScore,
      focusScore: data.focusScore,
      memoryScore: data.memoryScore,
      mentalFatigueScore: data.mentalFatigueScore,
      sleepScore: data.sleepScore,
      pathwayInterest: data.pathwayInterest,
      pathwayFitReason: data.pathwayFitReason,
      continuationLikelihood: data.continuationLikelihood,
      motivationType: data.motivationType,
      monthlySpend: data.monthlySpend,
      takesPrescriptionMeds: data.takesPrescriptionMeds,
      prescriptionMedsList: data.prescriptionMedsList ?? null,
      hasHealthConditions: data.hasHealthConditions,
      healthConditionsDetails: data.healthConditionsDetails ?? null,
      isPregnantOrBreastfeeding: data.isPregnantOrBreastfeeding,
      canDoCheckIns: data.canDoCheckIns,
      desiredChange: data.desiredChange,
    })
    .returning();

  req.log.info({ id: application.id, email: application.email }, "Application submitted");

  res.status(201).json(ListApplicationsResponseItem.parse(application));
});

router.patch("/applications/:id/status", async (req, res): Promise<void> => {
  const id = parseInt(req.params.id, 10);
  if (isNaN(id)) {
    res.status(400).json({ error: "Invalid application id" });
    return;
  }

  const parsed = UpdateApplicationStatusBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: parsed.error.message });
    return;
  }

  const [updated] = await db
    .update(applicationsTable)
    .set({ status: parsed.data.status })
    .where(eq(applicationsTable.id, id))
    .returning();

  if (!updated) {
    res.status(404).json({ error: "Application not found" });
    return;
  }

  req.log.info({ id: updated.id, status: updated.status }, "Application status updated");

  if (updated.status === "approved") {
    sendApprovalEmail({
      firstName: updated.firstName,
      lastName: updated.lastName,
      email: updated.email,
      pathwayInterest: updated.pathwayInterest,
    }).catch((err) => {
      req.log.error({ err, id: updated.id }, "Failed to send approval email");
    });
  }

  res.json(ListApplicationsResponseItem.parse(updated));
});

export default router;
