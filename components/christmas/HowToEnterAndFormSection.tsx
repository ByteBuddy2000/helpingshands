// .src/components/christmas/HowToEnterAndFormSection.tsx
"use client"
import { useEffect, useState } from "react"
import {
  AlertCircle,
  CheckCircle2,
  RotateCcw,
  ShieldCheck,
  Sparkles,
} from "lucide-react"
import { AnimatePresence, motion } from "framer-motion"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
// import { Input } from '@/components/ui/input';
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { HOW_TO_ENTER_STEPS } from "../../data/christmasDemoData"
import {
  RevealFromBottom,
  StaggerGroup,
  StaggerItem,
} from "@/components/ScrollReveal"
import { Input } from "../ui/input"
import type { InfoModalKey } from "@/data/aboutData"

interface EntryFormState {
  fullName: string
  email: string
  country: string
  phone: string
  isAdult: boolean
  oneEntryConfirmed: boolean
  termsAccepted: boolean
}

interface Country {
  name: string
  iso2: string
}

const COUNTRIES_API = "https://countriesnow.space/api/v0.1/countries/flag/images"
const COUNTRIES_CACHE_KEY = "helping-hands:countries:v1"

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null
}

function normalizeCountries(value: unknown): Country[] {
  if (!Array.isArray(value)) {
    return []
  }

  return value
    .map((country: unknown): Country | null => {
      if (!isRecord(country)) {
        return null
      }

      return {
        name: typeof country.name === "string" ? country.name.trim() : "",
        iso2:
          typeof country.iso2 === "string"
            ? country.iso2.trim().toUpperCase()
            : "",
      }
    })
    .filter(
      (country): country is Country =>
        country !== null && country.name !== "" && country.iso2 !== ""
    )
    .filter(
      (country, index, list) =>
        list.findIndex((item) => item.iso2 === country.iso2) === index
    )
    .sort((a, b) =>
      a.name.localeCompare(b.name, "en", { sensitivity: "base" })
    )
}

async function readCachedCountries(): Promise<Country[] | null> {
  await Promise.resolve()

  try {
    const cachedValue = window.localStorage.getItem(COUNTRIES_CACHE_KEY)
    if (!cachedValue) {
      return null
    }

    const cachedCountries = normalizeCountries(JSON.parse(cachedValue))
    if (cachedCountries.length === 0) {
      throw new Error("Cached country list is invalid.")
    }

    return cachedCountries
  } catch (error) {
    console.warn("Failed to read cached countries:", error)
    return null
  }
}

function cacheCountries(countries: Country[]) {
  try {
    window.localStorage.setItem(
      COUNTRIES_CACHE_KEY,
      JSON.stringify(countries)
    )
  } catch (error) {
    console.warn("Failed to cache countries:", error)
  }
}

const INITIAL_FORM: EntryFormState = {
  fullName: "",
  email: "",
  country: "",
  phone: "",
  isAdult: false,
  oneEntryConfirmed: false,
  termsAccepted: false,
}

interface HowToEnterAndFormSectionProps {
  onOpenInfo: (key: InfoModalKey) => void
}

export function HowToEnterAndFormSection({
  onOpenInfo,
}: HowToEnterAndFormSectionProps) {
  const [form, setForm] = useState<EntryFormState>(INITIAL_FORM)
  const [errorMsg, setErrorMsg] = useState<string>("")
  const [receiptCode, setReceiptCode] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [countries, setCountries] = useState<Country[]>([])
  const [isLoadingCountries, setIsLoadingCountries] = useState(true)
  const [countriesError, setCountriesError] = useState("")
  const [countriesRetry, setCountriesRetry] = useState(0)

  useEffect(() => {
    let isMounted = true

    const fetchCountries = async () => {
      try {
        const cachedCountries = await readCachedCountries()
        if (cachedCountries) {
          if (isMounted) {
            setCountries(cachedCountries)
            setIsLoadingCountries(false)
          }
          return
        }

        const response = await fetch(COUNTRIES_API, {
          method: "GET",
          headers: { Accept: "application/json" },
          cache: "no-store",
        })

        if (!response.ok) {
          throw new Error(`Countries API returned HTTP ${response.status}`)
        }

        const contentType = response.headers.get("content-type") || ""
        if (!contentType.includes("application/json")) {
          throw new Error("Countries API returned a non-JSON response.")
        }

        const result: unknown = await response.json()
        if (!isRecord(result) || !Array.isArray(result.data)) {
          throw new Error("Invalid countries API response format.")
        }

        if (result.error === true) {
          throw new Error(
            typeof result.msg === "string"
              ? result.msg
              : "Countries API returned an error."
          )
        }

        const normalizedCountries = normalizeCountries(result.data)

        if (normalizedCountries.length === 0) {
          throw new Error("The Countries API returned no valid countries.")
        }

        cacheCountries(normalizedCountries)
        if (isMounted) {
          setCountries(normalizedCountries)
        }
      } catch (error) {
        console.error("Failed to load countries:", error)

        if (isMounted) {
          setCountries([])
          setCountriesError(
            "Unable to load the country list. Please try again."
          )
        }
      } finally {
        if (isMounted) {
          setIsLoadingCountries(false)
        }
      }
    }

    void fetchCountries()

    return () => {
      isMounted = false
    }
  }, [countriesRetry])

  const resetForm = () => {
    setForm(INITIAL_FORM)
    setErrorMsg("")
    setReceiptCode(null)
  }

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setErrorMsg("")

    if (form.fullName.trim().length < 2) {
      setErrorMsg("Please enter your full name (at least 2 characters).")
      return
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(form.email.trim())) {
      setErrorMsg("Please enter a valid email address.")
      return
    }

    if (!form.country) {
      setErrorMsg("Please select your country or region.")
      return
    }

    if (form.phone.trim().length < 5 || form.phone.trim().length > 30) {
      setErrorMsg("Please enter a valid contact number.")
      return
    }

    if (!form.isAdult || !form.oneEntryConfirmed || !form.termsAccepted) {
      setErrorMsg(
        "Please confirm your eligibility, one-entry declaration, and acceptance of the terms."
      )
      return
    }

    const selectedCountry = countries.find(
      (country) => country.iso2 === form.country
    )
    if (!selectedCountry) {
      setErrorMsg("Please select a valid country or region.")
      return
    }

    setIsSubmitting(true)
    try {
      const response = await fetch("/api/sendEntry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          fullName: form.fullName.trim(),
          email: form.email.trim(),
          country: selectedCountry.name,
          countryCode: selectedCountry.iso2,
          phone: form.phone.trim(),
        }),
      })

      let result: unknown
      try {
        result = await response.json()
      } catch {
        throw new Error("The server returned an invalid response.")
      }

      if (!response.ok) {
        const message =
          isRecord(result) && typeof result.message === "string"
            ? result.message
            : "Unable to submit your entry. Please try again."
        throw new Error(message)
      }

      if (
        !isRecord(result) ||
        result.success !== true ||
        typeof result.receiptCode !== "string"
      ) {
        throw new Error("Unable to confirm your entry. Please try again.")
      }

      setReceiptCode(result.receiptCode)
    } catch (error) {
      setErrorMsg(
        error instanceof Error
          ? error.message
          : "Unable to submit your entry. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section
      id="enter"
      aria-labelledby="how-to-enter-heading"
      className="border-y border-[#e5dfd2] bg-[#f5f2eb] py-16 sm:py-22 lg:py-26"
    >
      <div className="mx-auto max-w-[1200px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left: How to Enter 5-step workflow */}
          <div className="lg:col-span-5">
            <RevealFromBottom distance={32}>
              <p className="text-[11px] font-bold tracking-[0.2em] text-[#B66D50] uppercase">
                How to Participate
              </p>
              <h2
                id="how-to-enter-heading"
                className="font-display mt-3 text-[clamp(1.85rem,3vw,2.65rem)] leading-[1.12] font-extrabold tracking-[-0.035em] text-balance text-[#1A3150]"
              >
                Five transparent steps,{" "}
                <span className="text-[#8a7040]">
                  zero fees at every stage.
                </span>
              </h2>
              <p className="mt-4 text-[15px] leading-[1.8] text-[#4a5a6f]">
                Take your chance to participate in the Christmas Giveaway 2026
                for an opportunity to win exciting prizes. Complete your entry,
                confirm your eligibility, and join the campaign before the
                closing date.
              </p>
            </RevealFromBottom>

            <StaggerGroup className="mt-8 space-y-4">
              {HOW_TO_ENTER_STEPS.map((item) => (
                <StaggerItem key={item.step}>
                  <div className="flex items-start gap-4 rounded-lg border border-[#e5dfd2] bg-[#FEFDFA] p-4">
                    <span className="font-display flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-[#1A3150] text-xs font-extrabold text-[#C6B993] tabular-nums">
                      {item.step}
                    </span>
                    <div>
                      <h3 className="font-display text-base font-bold text-[#1A3150]">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-sm leading-[1.65] text-[#4a5a6f]">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </StaggerGroup>
          </div>

          {/* Right: Official Campaign Entry Form */}
          <RevealFromBottom
            distance={40}
            delay={0.08}
            className="lg:col-span-7"
          >
            <Card className="rounded-xl border border-[#DBCEAC] bg-[#FEFDFA] p-6 text-[#17263d] shadow-md ring-0 sm:p-8">
              <CardHeader className="border-b border-[#e5dfd2] p-0 pb-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div>
                    <p className="text-[11px] font-bold tracking-[0.18em] text-[#B66D50] uppercase">
                      Christmas Giveaway 2026 · Official Entry
                    </p>

                    <CardTitle className="font-display mt-1 text-2xl font-extrabold tracking-[-0.025em] text-[#1A3150]">
                      Enter the Community Giveaway
                    </CardTitle>

                    <p className="mt-2 text-sm leading-relaxed text-[#627285]">
                      Complete the form below to register your participation in
                      the Helping Hands Christmas Community Giveaway.
                    </p>
                  </div>
                </div>
              </CardHeader>

              <CardContent className="mt-6 p-0">
                <AnimatePresence mode="wait">
                  {receiptCode ? (
                    <motion.div
                      key="entry-receipt"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -12 }}
                      transition={{
                        duration: 0.25,
                        ease: [0.16, 1, 0.3, 1],
                      }}
                      className="rounded-lg border border-[#C6B993] bg-[#f5f2eb] p-6"
                    >
                      <div className="flex items-start gap-3">
                        <CheckCircle2
                          className="mt-0.5 h-6 w-6 shrink-0 text-[#B66D50]"
                          aria-hidden="true"
                        />

                        <div>
                          <p className="text-xs font-bold tracking-[0.16em] text-[#8a7040] uppercase">
                            Entry Confirmation
                          </p>

                          <h3 className="font-display mt-1 text-xl font-extrabold text-[#1A3150]">
                            Your Entry Has Been Received
                          </h3>

                          <p className="mt-2 text-sm leading-relaxed text-[#4a5a6f]">
                            Thank you,{" "}
                            <strong className="text-[#1A3150]">
                              {form.fullName}
                            </strong>
                            . Your entry has been emailed to the campaign team.
                          </p>

                          <div className="mt-4 rounded-md border border-[#DBCEAC] bg-[#FFFEFA] p-4">
                            <p className="text-[10px] font-bold tracking-[0.15em] text-[#8a7040] uppercase">
                              Your Entry Reference
                            </p>

                            <p className="mt-1 text-lg font-extrabold tracking-wide text-[#1A3150]">
                              {receiptCode}
                            </p>

                            <p className="mt-2 text-xs leading-relaxed text-[#627285]">
                              Please retain this reference for future
                              correspondence.
                            </p>
                          </div>

                          <p className="mt-4 text-xs leading-relaxed text-[#627285]">
                            Entry confirmation does not constitute a guarantee
                            of selection. All entries remain subject to the
                            published eligibility requirements and campaign
                            rules.
                          </p>

                          <Button
                            type="button"
                            onClick={resetForm}
                            className="mt-5 h-10 cursor-pointer gap-2 rounded bg-[#162842] px-5 text-xs font-bold text-[#FFFEFA] hover:bg-[#213C5C]"
                          >
                            <RotateCcw
                              className="h-3.5 w-3.5 text-[#C6B993]"
                              aria-hidden="true"
                            />
                            <span>Return to Campaign</span>
                          </Button>
                        </div>
                      </div>
                    </motion.div>
                  ) : (
                    <motion.form
                      key="campaign-entry-form"
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      onSubmit={handleSubmit}
                      noValidate
                      className="space-y-5"
                    >
                      {/* Personal Information */}
                      <div>
                        <h3 className="text-sm font-extrabold text-[#1A3150]">
                          Personal Information
                        </h3>

                        <p className="mt-1 text-xs text-[#627285]">
                          Enter your contact details for the campaign team.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <Label
                            htmlFor="fullName"
                            className="text-xs font-bold tracking-[0.08em] text-[#1A3150] uppercase"
                          >
                            Full Legal Name{" "}
                            <span className="text-[#B66D50]">*</span>
                          </Label>

                          <Input
                            id="fullName"
                            type="text"
                            autoComplete="name"
                            value={form.fullName}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                fullName: e.target.value,
                              }))
                            }
                            placeholder="Enter your full name"
                            required
                            className="mt-2 h-11 rounded border-[#d6cfc0] bg-[#FFFEFA] px-3.5 text-sm text-[#17263d]"
                          />
                        </div>

                        <div>
                          <Label
                            htmlFor="email"
                            className="text-xs font-bold tracking-[0.08em] text-[#1A3150] uppercase"
                          >
                            Email Address{" "}
                            <span className="text-[#B66D50]">*</span>
                          </Label>

                          <Input
                            id="email"
                            type="email"
                            autoComplete="email"
                            value={form.email}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                email: e.target.value,
                              }))
                            }
                            placeholder="Enter your email address"
                            required
                            className="mt-2 h-11 rounded border-[#d6cfc0] bg-[#FFFEFA] px-3.5 text-sm text-[#17263d]"
                          />
                        </div>
                      </div>

                      {/* Contact Information */}
                      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                        <div>
                          <Label
                            htmlFor="country"
                            className="text-xs font-bold tracking-[0.08em] text-[#1A3150] uppercase"
                          >
                            Country / Region{" "}
                            <span className="text-[#B66D50]">*</span>
                          </Label>

                          <Select
                            value={form.country}
                            onValueChange={(val) =>
                              setForm((p) => ({
                                ...p,
                                country: val ?? "",
                              }))
                            }
                          >
                            <SelectTrigger
                              id="country"
                              disabled={isLoadingCountries || !!countriesError}
                              className="mt-2 h-11 w-full rounded border-[#d6cfc0] bg-[#FFFEFA] px-3.5 text-sm text-[#17263d]"
                            >
                              <SelectValue
                                placeholder={
                                  isLoadingCountries
                                    ? "Loading countries..."
                                    : "Select your country"
                                }
                              />
                            </SelectTrigger>

                            <SelectContent className="rounded-lg border-[#e5dfd2] bg-[#FFFEFA] text-[#17263d]">
                              {countries.map((country) => (
                                <SelectItem
                                  key={country.iso2}
                                  value={country.iso2}
                                >
                                  {country.name}
                                </SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                          {countriesError && (
                            <div className="mt-2 flex items-center justify-between gap-3 text-xs text-[#7c3f28]">
                              <p role="alert">{countriesError}</p>
                              <button
                                type="button"
                                onClick={() => {
                                  setCountriesError("")
                                  setIsLoadingCountries(true)
                                  setCountriesRetry((retry) => retry + 1)
                                }}
                                className="shrink-0 cursor-pointer font-bold underline underline-offset-2"
                              >
                                Try again
                              </button>
                            </div>
                          )}
                        </div>

                        <div>
                          <Label
                            htmlFor="phone"
                            className="text-xs font-bold tracking-[0.08em] text-[#1A3150] uppercase"
                          >
                            Contact Number{" "}
                            <span className="text-[#B66D50]">*</span>
                          </Label>

                          <Input
                            id="phone"
                            type="tel"
                            autoComplete="tel"
                            value={form.phone}
                            onChange={(e) =>
                              setForm((p) => ({
                                ...p,
                                phone: e.target.value,
                              }))
                            }
                            placeholder="Enter your phone number"
                            required
                            className="mt-2 h-11 rounded border-[#d6cfc0] bg-[#FFFEFA] px-3.5 text-sm text-[#17263d]"
                          />
                        </div>
                      </div>

                      {/* Eligibility & Declaration */}
                      <div className="space-y-3 rounded-lg border border-[#e5dfd2] bg-[#f5f2eb]/70 p-4">
                        <h3 className="text-sm font-extrabold text-[#1A3150]">
                          Eligibility & Declaration
                        </h3>

                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="age"
                            checked={form.isAdult}
                            onCheckedChange={(checked) =>
                              setForm((p) => ({
                                ...p,
                                isAdult: checked === true,
                              }))
                            }
                            className="mt-0.5 border-[#1A3150]"
                          />

                          <Label
                            htmlFor="age"
                            className="cursor-pointer text-xs leading-relaxed font-medium text-[#17263d]"
                          >
                            I confirm that I am at least 18 years of age and
                            meet the minimum age requirement.
                          </Label>
                        </div>

                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="one-entry"
                            checked={form.oneEntryConfirmed}
                            onCheckedChange={(checked) =>
                              setForm((p) => ({
                                ...p,
                                oneEntryConfirmed: checked === true,
                              }))
                            }
                            className="mt-0.5 border-[#1A3150]"
                          />

                          <Label
                            htmlFor="one-entry"
                            className="cursor-pointer text-xs leading-relaxed font-medium text-[#17263d]"
                          >
                            I confirm that I am submitting one entry only and
                            have provided accurate information.
                          </Label>
                        </div>

                        <div className="flex items-start gap-3">
                          <Checkbox
                            id="terms"
                            checked={form.termsAccepted}
                            onCheckedChange={(checked) =>
                              setForm((p) => ({
                                ...p,
                                termsAccepted: checked === true,
                              }))
                            }
                            className="mt-0.5 border-[#1A3150]"
                          />

                          <Label
                            htmlFor="terms"
                            className="cursor-pointer text-xs leading-relaxed font-medium text-[#17263d]"
                          >
                            I have read and agree to the official{" "}
                            <a
                              href="/terms"
                              onClick={(event) => {
                                event.preventDefault()
                                event.stopPropagation()
                                onOpenInfo("terms")
                              }}
                              className="font-bold text-[#B66D50] underline underline-offset-2"
                            >
                              Terms & Conditions
                            </a>{" "}
                            and{" "}
                            <a
                              href="/privacy"
                              onClick={(event) => {
                                event.preventDefault()
                                event.stopPropagation()
                                onOpenInfo("privacy")
                              }}
                              className="font-bold text-[#B66D50] underline underline-offset-2"
                            >
                              Privacy Notice
                            </a>
                            .
                          </Label>
                        </div>
                      </div>

                      {errorMsg && (
                        <div
                          role="alert"
                          className="rounded border border-[#B66D50] bg-[#B66D50]/10 p-3.5 text-xs font-semibold text-[#7c3f28]"
                        >
                          {errorMsg}
                        </div>
                      )}

                      <div className="space-y-3 pt-1">
                        <Button
                          type="submit"
                          disabled={isSubmitting}
                          className="h-12 w-full cursor-pointer rounded bg-[#162842] px-7 text-sm font-bold text-[#FFFEFA] hover:bg-[#213C5C] disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          {isSubmitting
                            ? "Submitting Entry..."
                            : "Submit Entry"}
                        </Button>
                      </div>
                    </motion.form>
                  )}
                </AnimatePresence>
              </CardContent>
            </Card>
          </RevealFromBottom>
        </div>
      </div>
    </section>
  )
}
