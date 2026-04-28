import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSubmitApplication } from "@workspace/api-client-react";
import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Slider } from "@/components/ui/slider";

const formSchema = z.object({
  firstName: z.string().min(2, "First name is required"),
  lastName: z.string().min(2, "Last name is required"),
  email: z.string().email("Invalid email address"),
  mobile: z.string().min(5, "Mobile number is required"),
  country: z.string().min(1, "Country is required"),
  description: z.string().min(1, "Please select an option"),
  goals: z.array(z.string()).min(1, "Please select at least one option"),
  baselineStress: z.number().min(0).max(10),
  baselineFocus: z.number().min(0).max(10),
  baselineMemory: z.number().min(0).max(10),
  baselineFatigue: z.number().min(0).max(10),
  baselineSleep: z.number().min(0).max(10),
  pathways: z.array(z.string()).min(1, "Please select at least one pathway"),
  pathwayReason: z.string().optional(),
  continuationLikelihood: z.string().min(1, "Please select an option"),
  applicantType: z.string().min(1, "Please select an option"),
  currentSpend: z.string().min(1, "Please select an option"),
  medication: z.enum(["yes", "no"]),
  medicationDetails: z.string().optional(),
  healthConditions: z.enum(["yes", "no"]),
  healthConditionsDetails: z.string().optional(),
  pregnant: z.enum(["yes", "no"]),
  commitment: z.enum(["yes", "no"]),
  biggestChange: z.string().min(5, "Please share what change you'd like to see"),
});

export function ApplicationForm() {
  const [step, setStep] = useState(1);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const submitMutation = useSubmitApplication();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      firstName: "",
      lastName: "",
      email: "",
      mobile: "",
      country: "",
      description: "",
      goals: [],
      baselineStress: 5,
      baselineFocus: 5,
      baselineMemory: 5,
      baselineFatigue: 5,
      baselineSleep: 5,
      pathways: [],
      pathwayReason: "",
      continuationLikelihood: "",
      applicantType: "",
      currentSpend: "",
      medication: "no",
      medicationDetails: "",
      healthConditions: "no",
      healthConditionsDetails: "",
      pregnant: "no",
      commitment: "no",
      biggestChange: "",
    },
  });

  const nextStep = async () => {
    let isValid = false;
    if (step === 1) {
      isValid = await form.trigger(["firstName", "lastName", "email", "mobile", "country"]);
    } else if (step === 2) {
      isValid = await form.trigger(["description"]);
    } else if (step === 3) {
      isValid = await form.trigger(["goals"]);
    } else if (step === 4) {
      isValid = true;
    } else if (step === 5) {
      isValid = await form.trigger(["pathways", "pathwayReason"]);
    } else if (step === 6) {
      isValid = await form.trigger(["continuationLikelihood", "applicantType", "currentSpend"]);
    } else if (step === 7) {
      isValid = await form.trigger(["medication", "medicationDetails", "healthConditions", "healthConditionsDetails", "pregnant"]);
    }

    if (isValid) {
      setStep(step + 1);
      // scroll to top of form
      const formEl = document.getElementById("contact_form");
      if (formEl) {
         formEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  const prevStep = () => {
    setStep(step - 1);
  };

  function onSubmit(values: z.infer<typeof formSchema>) {
    submitMutation.mutate(
      {
        data: {
          firstName: values.firstName,
          lastName: values.lastName,
          email: values.email,
          mobile: values.mobile,
          country: values.country,
          roleDescription: values.description,
          wantHelpWith: values.goals,
          stressScore: values.baselineStress,
          focusScore: values.baselineFocus,
          memoryScore: values.baselineMemory,
          mentalFatigueScore: values.baselineFatigue,
          sleepScore: values.baselineSleep,
          pathwayInterest: values.pathways,
          pathwayFitReason: values.pathwayReason ?? "",
          continuationLikelihood: values.continuationLikelihood,
          motivationType: values.applicantType,
          monthlySpend: values.currentSpend,
          takesPrescriptionMeds: values.medication === "yes",
          prescriptionMedsList: values.medicationDetails || null,
          hasHealthConditions: values.healthConditions === "yes",
          healthConditionsDetails: values.healthConditionsDetails || null,
          isPregnantOrBreastfeeding: values.pregnant === "yes",
          canDoCheckIns: values.commitment === "yes",
          desiredChange: values.biggestChange,
        },
      },
      {
        onSuccess: () => {
          setIsSubmitted(true);
        },
      }
    );
  }

  if (isSubmitted) {
    return (
      <div className="bg-[#111111] border border-primary/20 p-8 md:p-12 text-center">
        <h3 className="font-serif text-2xl text-primary mb-4">Application Received</h3>
        <p className="text-secondary-foreground">Thanks — your application has been received. I'll review it personally and be in touch by email with the outcome and next steps.</p>
      </div>
    );
  }

  return (
    <div className="bg-[#111111] border border-primary/20 p-6 md:p-10 relative overflow-hidden" id="contact_form">
      <div className="mb-8">
        <div className="flex items-center justify-between mb-2">
          <h3 className="font-serif text-xl text-primary">Founding Application</h3>
          <span className="text-sm font-sans tracking-widest text-primary/70 uppercase">Step {step} of 8</span>
        </div>
        <div className="h-1 w-full bg-black">
          <div 
            className="h-full bg-primary transition-all duration-300 ease-out" 
            style={{ width: `${(step / 8) * 100}%` }}
          />
        </div>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          
          {step === 1 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h4 className="font-serif text-lg text-white mb-6">Your Details</h4>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <FormField
                  control={form.control}
                  name="firstName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-secondary-foreground">First Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="John" {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="lastName"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-secondary-foreground">Last Name *</FormLabel>
                      <FormControl>
                        <Input placeholder="Doe" {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
              </div>
              <FormField
                control={form.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-foreground">Email *</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="john@example.com" {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="mobile"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-foreground">Mobile *</FormLabel>
                    <FormControl>
                      <Input placeholder="+61 400 000 000" {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="country"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-foreground">Country *</FormLabel>
                    <Select onValueChange={field.onChange} defaultValue={field.value}>
                      <FormControl>
                        <SelectTrigger className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary">
                          <SelectValue placeholder="Select your country" />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent className="bg-[#111111] border-primary/20 text-white">
                        <SelectItem value="australia">Australia</SelectItem>
                        <SelectItem value="international">International</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 2 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h4 className="font-serif text-lg text-white mb-6">About You</h4>
              <FormField
                control={form.control}
                name="description"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Which best describes you right now?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {[
                          "Founder/business owner",
                          "Executive/manager",
                          "Professional/knowledge worker",
                          "Parent juggling a lot",
                          "Creative/freelancer",
                          "Shift worker",
                          "Other"
                        ].map((option) => (
                          <FormItem key={option} className="flex items-center space-x-3 space-y-0 p-3 border border-white/10 rounded hover:border-primary/50 transition-colors bg-black">
                            <FormControl>
                              <RadioGroupItem value={option} className="border-primary text-primary" />
                            </FormControl>
                            <FormLabel className="font-normal text-white cursor-pointer w-full">
                              {option}
                            </FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 3 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-4">
              <h4 className="font-serif text-lg text-white mb-6">What You Want Help With</h4>
              <FormField
                control={form.control}
                name="goals"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-secondary-foreground text-base">What do you most want help with right now?</FormLabel>
                      <FormDescription className="text-white/50">Select all that apply.</FormDescription>
                    </div>
                    <div className="space-y-2">
                      {[
                        { id: "calm", label: "Staying calm and clear under pressure" },
                        { id: "memory", label: "Memory, recall, and mental sharpness" },
                        { id: "energy", label: "Clean mental and physical energy" },
                        { id: "sleep", label: "Better sleep and next-day recovery" },
                      ].map((item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="goals"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-start space-x-3 space-y-0 p-3 border border-white/10 rounded hover:border-primary/50 transition-colors bg-black"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== item.id
                                            )
                                          )
                                    }}
                                    className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-black"
                                  />
                                </FormControl>
                                <FormLabel className="font-normal text-white cursor-pointer w-full">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 4 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-8">
              <h4 className="font-serif text-lg text-white mb-2">Baseline</h4>
              <p className="text-secondary-foreground text-sm mb-6">Over the last 7 days, how much of a problem have these been for you?<br/>(0 = not a problem · 10 = a major problem)</p>
              
              {[
                { name: "baselineStress", label: "Stress / overwhelm" },
                { name: "baselineFocus", label: "Focus" },
                { name: "baselineMemory", label: "Memory / recall" },
                { name: "baselineFatigue", label: "Mental fatigue / brain fog" },
                { name: "baselineSleep", label: "Sleep / recovery" }
              ].map((slider) => (
                <FormField
                  key={slider.name}
                  control={form.control}
                  name={slider.name as any}
                  render={({ field }) => (
                    <FormItem>
                      <div className="flex justify-between mb-2">
                        <FormLabel className="text-white font-normal">{slider.label}</FormLabel>
                        <span className="text-primary font-bold">{field.value}</span>
                      </div>
                      <FormControl>
                        <Slider
                          min={0}
                          max={10}
                          step={1}
                          defaultValue={[field.value]}
                          onValueChange={(vals) => field.onChange(vals[0])}
                          className="w-full"
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />
              ))}
            </motion.div>
          )}

          {step === 5 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <h4 className="font-serif text-lg text-white mb-6">Pathway Interest</h4>
              
              <FormField
                control={form.control}
                name="pathways"
                render={() => (
                  <FormItem>
                    <div className="mb-4">
                      <FormLabel className="text-secondary-foreground text-base">Which pathway(s) are you most interested in?</FormLabel>
                    </div>
                    <div className="space-y-2">
                      {[
                        { id: "calm-focus", label: "Calm Focus" },
                        { id: "high-gear", label: "High Gear" },
                        { id: "sleep-easy", label: "Sleep Easy" },
                        { id: "not-sure", label: "Not sure yet" },
                      ].map((item) => (
                        <FormField
                          key={item.id}
                          control={form.control}
                          name="pathways"
                          render={({ field }) => {
                            return (
                              <FormItem
                                key={item.id}
                                className="flex flex-row items-start space-x-3 space-y-0 p-3 border border-white/10 rounded hover:border-primary/50 transition-colors bg-black"
                              >
                                <FormControl>
                                  <Checkbox
                                    checked={field.value?.includes(item.id)}
                                    onCheckedChange={(checked) => {
                                      return checked
                                        ? field.onChange([...field.value, item.id])
                                        : field.onChange(
                                            field.value?.filter(
                                              (value) => value !== item.id
                                            )
                                          )
                                    }}
                                    className="border-primary data-[state=checked]:bg-primary data-[state=checked]:text-black"
                                  />
                                </FormControl>
                                <FormLabel className="font-normal text-white cursor-pointer w-full">
                                  {item.label}
                                </FormLabel>
                              </FormItem>
                            )
                          }}
                        />
                      ))}
                    </div>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="pathwayReason"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-foreground">What makes that pathway feel like the best fit for you?</FormLabel>
                    <FormControl>
                      <Textarea 
                        placeholder="Briefly explain..." 
                        {...field} 
                        className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary min-h-[100px]"
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 6 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <h4 className="font-serif text-lg text-white mb-6">Fit Questions</h4>
              
              <FormField
                control={form.control}
                name="continuationLikelihood"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">If Golden Synergy worked very well for you, how likely would you be to continue after the founding period at a higher ongoing price?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {["Very likely", "Somewhat likely", "Unsure", "Unlikely"].map((option) => (
                          <FormItem key={option} className="flex items-center space-x-3 space-y-0 p-3 border border-white/10 rounded bg-black">
                            <FormControl>
                              <RadioGroupItem value={option} className="border-primary text-primary" />
                            </FormControl>
                            <FormLabel className="font-normal text-white cursor-pointer w-full">{option}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="applicantType"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Which best describes you?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex flex-col space-y-2"
                      >
                        {[
                          "I'm applying because I genuinely want the product if it works",
                          "I'm interested but price will strongly affect whether I continue",
                          "I'd probably only do it at the founding discount"
                        ].map((option) => (
                          <FormItem key={option} className="flex items-start space-x-3 space-y-0 p-3 border border-white/10 rounded bg-black">
                            <FormControl className="mt-1">
                              <RadioGroupItem value={option} className="border-primary text-primary shrink-0" />
                            </FormControl>
                            <FormLabel className="font-normal text-white cursor-pointer w-full leading-relaxed">{option}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="currentSpend"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Roughly how much do you currently spend each month on supplements, wellness, nootropics, recovery tools, or similar?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="grid grid-cols-2 gap-2"
                      >
                        {["$0–50", "$50–100", "$100–200", "$200+"].map((option) => (
                          <FormItem key={option} className="flex items-center justify-center space-x-0 space-y-0 border border-white/10 rounded bg-black h-12 relative">
                            <FormControl className="absolute opacity-0 w-full h-full cursor-pointer">
                              <RadioGroupItem value={option} />
                            </FormControl>
                            <FormLabel className={`font-normal w-full h-full flex items-center justify-center cursor-pointer transition-colors ${field.value === option ? 'bg-primary/10 text-primary border-primary border' : 'text-white hover:bg-white/5'}`}>{option}</FormLabel>
                          </FormItem>
                        ))}
                      </RadioGroup>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 7 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <h4 className="font-serif text-lg text-white mb-2">Suitability</h4>
              <div className="bg-primary/10 border border-primary/20 p-4 text-sm text-primary mb-6">
                If you take prescription medication, have a significant health condition, or are pregnant or breastfeeding, please check with your doctor or pharmacist before starting any new supplement.
              </div>

              <FormField
                control={form.control}
                name="medication"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Are you currently taking any prescription medication?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="yes" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="no" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
              {form.watch("medication") === "yes" && (
                <FormField
                  control={form.control}
                  name="medicationDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-secondary-foreground">Please list them briefly</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                      </FormControl>
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="healthConditions"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Do you have any significant health conditions, or anything important I should know?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="yes" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="no" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
              {form.watch("healthConditions") === "yes" && (
                <FormField
                  control={form.control}
                  name="healthConditionsDetails"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-secondary-foreground">Please explain briefly</FormLabel>
                      <FormControl>
                        <Textarea {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary" />
                      </FormControl>
                    </FormItem>
                  )}
                />
              )}

              <FormField
                control={form.control}
                name="pregnant"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Are you currently pregnant or breastfeeding?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="yes" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="no" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />
            </motion.div>
          )}

          {step === 8 && (
            <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-6">
              <h4 className="font-serif text-lg text-white mb-6">Commitment</h4>
              
              <FormField
                control={form.control}
                name="commitment"
                render={({ field }) => (
                  <FormItem className="space-y-3">
                    <FormLabel className="text-secondary-foreground text-base">Can you do a short daily check-in and honest weekly feedback while you are participating?</FormLabel>
                    <FormControl>
                      <RadioGroup
                        onValueChange={field.onChange}
                        defaultValue={field.value}
                        className="flex space-x-4"
                      >
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="yes" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">Yes</FormLabel>
                        </FormItem>
                        <FormItem className="flex items-center space-x-2 space-y-0">
                          <FormControl>
                            <RadioGroupItem value="no" className="border-primary text-primary" />
                          </FormControl>
                          <FormLabel className="font-normal text-white cursor-pointer">No</FormLabel>
                        </FormItem>
                      </RadioGroup>
                    </FormControl>
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="biggestChange"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel className="text-secondary-foreground">What is the single biggest change you'd want to notice by week 3?</FormLabel>
                    <FormControl>
                      <Textarea {...field} className="bg-black border-white/10 text-white focus:border-primary focus:ring-primary min-h-[100px]" />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <div className="text-sm text-white/50 border-t border-white/10 pt-6">
                Important: Golden Synergy is a high-touch pilot. By applying, you agree to receive email and SMS updates related to your application and the protocol.
              </div>
            </motion.div>
          )}

          <div className="flex justify-between pt-6 border-t border-white/10 mt-8">
            {step > 1 ? (
              <Button type="button" variant="outline" onClick={prevStep} className="border-white/20 text-white hover:bg-white/10">
                Back
              </Button>
            ) : (
              <div></div>
            )}
            
            {step < 8 ? (
              <Button type="button" onClick={nextStep} className="bg-transparent border border-primary text-primary hover:bg-primary/10 tracking-widest uppercase rounded-none px-8">
                Continue
              </Button>
            ) : (
              <Button type="submit" disabled={submitMutation.isPending} className="bg-primary text-black hover:bg-primary/90 tracking-widest uppercase rounded-none px-8 font-bold disabled:opacity-60">
                {submitMutation.isPending ? "Submitting..." : "Submit Application"}
              </Button>
            )}
          </div>
          {submitMutation.isError && (
            <p className="text-red-400 text-sm text-center mt-2">Something went wrong. Please try again.</p>
          )}
        </form>
      </Form>
    </div>
  );
}
