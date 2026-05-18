"use client"

import { useCallback, useMemo, useState } from "react"
import dynamic from "next/dynamic"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowLeft, Volume2, VolumeX, Sparkles, Waves, GalleryHorizontalEnd, ImageUp, SlidersHorizontal, Wand2 } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { BottomNav } from "@/components/navigation/bottom-nav"
import { Badge } from "@/components/ui/badge"
import { toast } from "sonner"

const InkBackground = dynamic(() => import("./components/ink-background"), { ssr: false })
const TraditionalPattern = dynamic(() => import("./components/traditional-pattern"), { ssr: false })
const DyeVatUpload = dynamic(() => import("./components/dye-vat-upload"))
const WorksGallery = dynamic(() => import("./components/works-gallery"))
const StyleSelection = dynamic(() => import("./components/style-selection"))
const ParameterAdjustment = dynamic(() => import("./components/parameter-adjustment"))
const PreviewComparison = dynamic(() => import("./components/preview-comparison"))

const steps = [
  { key: "upload", label: "投入染缸", number: 1, hint: "上传原图" },
  { key: "style", label: "选择风格", number: 2, hint: "挑选气质" },
  { key: "adjust", label: "调配染料", number: 3, hint: "细调参数" },
  { key: "preview", label: "预览成品", number: 4, hint: "对比保存" },
] as const

const styleLabels: Record<string, string> = {
  "classic-indigo": "经典蓝染",
  "shibori-pattern": "扎染纹理",
  "modern-geometric": "现代几何",
  "nature-inspired": "自然元素",
  minimalist: "极简主义",
  "vintage-wash": "复古水洗",
}

type StepKey = (typeof steps)[number]["key"]

type WorkshopParameters = {
  styleStrength: number
  detailRetention: number
  colorSaturation: number
  textureComplexity: number
  artEffectIntensity: number
}

const defaultParameters: WorkshopParameters = {
  styleStrength: 75,
  detailRetention: 50,
  colorSaturation: 60,
  textureComplexity: 65,
  artEffectIntensity: 70,
}

export default function ImmersiveAICreate() {
  const [currentStep, setCurrentStep] = useState<StepKey>("upload")
  const [uploadedImage, setUploadedImage] = useState<string | null>(null)
  const [selectedStyle, setSelectedStyle] = useState<string | null>(null)
  const [parameters, setParameters] = useState(defaultParameters)
  const [generatedImage, setGeneratedImage] = useState<string | null>(null)
  const [isGenerating, setIsGenerating] = useState(false)
  const [audioEnabled, setAudioEnabled] = useState(false)

  const currentStepIndex = steps.findIndex((step) => step.key === currentStep)
  const selectedStyleLabel = selectedStyle ? styleLabels[selectedStyle] ?? selectedStyle : "未选择"

  const galleryWorks = useMemo(() => {
    if (!generatedImage || !selectedStyle) {
      return []
    }

    return [
      {
        id: "latest-preview",
        originalImage: uploadedImage || generatedImage,
        processedImage: generatedImage,
        style: selectedStyleLabel,
        username: "本次创作",
        createdAt: new Date(),
      },
    ]
  }, [generatedImage, selectedStyle, selectedStyleLabel, uploadedImage])

  const handleImageUpload = useCallback((imageData: string) => {
    setUploadedImage(imageData)
    setGeneratedImage(null)

    window.setTimeout(() => {
      setCurrentStep("style")
      toast.success("图片已经投入染缸，继续挑选蓝染风格吧。", {
        duration: 2600,
      })
    }, 800)
  }, [])

  const handleStyleSelect = useCallback((styleId: string) => {
    setSelectedStyle(styleId)
    setCurrentStep("adjust")
    toast.success("风格已锁定，现在可以开始细调参数。", {
      duration: 2200,
    })
  }, [])

  const handleGeneratePreview = useCallback(async () => {
    if (!uploadedImage || !selectedStyle) return

    setIsGenerating(true)
    toast("AI 正在为你调色染制...", {
      description: "先保留上传图作为演示结果，后面可以直接接入真实生成接口。",
      duration: 2600,
    })

    window.setTimeout(() => {
      setGeneratedImage(uploadedImage)
      setIsGenerating(false)
      setCurrentStep("preview")
      toast.success("本轮创作已完成，可以直接查看对比。")
    }, 1800)
  }, [uploadedImage, selectedStyle])

  const handleRestart = useCallback(() => {
    setCurrentStep("upload")
    setUploadedImage(null)
    setSelectedStyle(null)
    setGeneratedImage(null)
    setParameters(defaultParameters)
    toast.info("工坊已重置，可以开始新的蓝染创作。")
  }, [])

  const handleDownload = useCallback(
    (imageType: "original" | "processed") => {
      const imageUrl = imageType === "original" ? uploadedImage : generatedImage
      if (!imageUrl) {
        toast.error("当前没有可下载的图片。")
        return
      }

      const link = document.createElement("a")
      link.href = imageUrl
      link.download = imageType === "original" ? "indigo-original.png" : "indigo-result.png"
      link.click()
      toast.success(imageType === "original" ? "原图已开始下载。" : "成品图已开始下载。")
    },
    [generatedImage, uploadedImage]
  )

  const toggleAudio = useCallback(() => {
    setAudioEnabled((prev) => !prev)
    toast(audioEnabled ? "环境音已关闭" : "环境音已开启", {
      duration: 1400,
    })
  }, [audioEnabled])

  const summaryItems = [
    {
      icon: ImageUp,
      label: "上传状态",
      value: uploadedImage ? "已放入原图" : "等待图片",
    },
    {
      icon: Wand2,
      label: "当前风格",
      value: selectedStyleLabel,
    },
    {
      icon: SlidersHorizontal,
      label: "参数状态",
      value: `${parameters.styleStrength}/${parameters.colorSaturation}/${parameters.textureComplexity}`,
    },
  ]

  return (
    <div className="relative min-h-screen overflow-hidden pb-20">
      <InkBackground />
      <TraditionalPattern />

      <header className="sticky top-0 z-40 border-b border-blue-100/70 bg-white/82 backdrop-blur-xl">
        <div className="mx-auto max-w-6xl px-4 pb-3 pt-4">
          <div className="flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
              <Link href="/store">
                <Button variant="ghost" size="icon" className="mt-1 rounded-full hover:bg-blue-50">
                  <ArrowLeft className="h-5 w-5" />
                </Button>
              </Link>

              <motion.div initial={{ opacity: 0, x: -12 }} animate={{ opacity: 1, x: 0 }} className="min-w-0">
                <div className="mb-2 flex items-center gap-3">
                  <div className="rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 p-3 shadow-[0_12px_30px_rgba(37,99,235,0.22)]">
                    <Sparkles className="h-6 w-6 text-white" />
                  </div>
                  <div className="min-w-0">
                    <h1 className="truncate text-[1.45rem] font-bold tracking-tight text-blue-900">AI蓝染创作工坊</h1>
                    <p className="text-sm text-blue-600">传统工艺与数字创作的轻量工作台</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Badge className="rounded-full bg-blue-50 px-3 py-1 text-blue-700 hover:bg-blue-50">上传原图</Badge>
                  <Badge className="rounded-full bg-indigo-50 px-3 py-1 text-indigo-700 hover:bg-indigo-50">选择风格</Badge>
                  <Badge className="rounded-full bg-slate-50 px-3 py-1 text-slate-700 hover:bg-slate-50">预览对比</Badge>
                </div>
              </motion.div>
            </div>

            <Button
              variant="outline"
              size="icon"
              onClick={toggleAudio}
              className="mt-1 rounded-2xl border-blue-100 bg-white/80 hover:bg-blue-50"
            >
              {audioEnabled ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
            </Button>
          </div>

          <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
            {steps.map((step, index) => {
              const isCurrent = step.key === currentStep
              const isDone = index < currentStepIndex

              return (
                <div
                  key={step.key}
                  className={`min-w-[132px] flex-1 rounded-2xl border px-3 py-3 transition-all ${
                    isCurrent
                      ? "border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 shadow-sm"
                      : isDone
                        ? "border-blue-100 bg-white/80"
                        : "border-slate-200/80 bg-white/55"
                  }`}
                >
                  <div className="mb-2 flex items-center gap-2">
                    <div
                      className={`flex h-7 w-7 items-center justify-center rounded-full text-xs font-semibold ${
                        isCurrent
                          ? "bg-blue-600 text-white"
                          : isDone
                            ? "bg-blue-100 text-blue-700"
                            : "bg-slate-200 text-slate-500"
                      }`}
                    >
                      {step.number}
                    </div>
                    <div className={`h-1 flex-1 rounded-full ${isDone || isCurrent ? "bg-blue-200" : "bg-slate-200"}`}>
                      <div className={`h-full rounded-full ${isDone ? "w-full bg-blue-500" : isCurrent ? "w-2/3 bg-blue-400" : "w-0"}`} />
                    </div>
                  </div>
                  <p className={`text-sm font-semibold ${isCurrent ? "text-blue-800" : isDone ? "text-blue-700" : "text-slate-500"}`}>
                    {step.label}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">{step.hint}</p>
                </div>
              )
            })}
          </div>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-4 py-5">
        <div className="mb-5 grid gap-3 lg:grid-cols-[minmax(0,1.5fr)_minmax(280px,0.8fr)]">
          <div className="rounded-3xl border border-white/70 bg-white/72 p-4 backdrop-blur-xl">
            <div className="mb-2 flex items-center gap-2 text-blue-700">
              <Waves className="h-4 w-4" />
              <span className="text-sm font-semibold">创作节奏</span>
            </div>
            <p className="text-sm leading-6 text-slate-600">
              这版工坊把主流程收紧成四步，先完成上传和选风格，再展开细调，不让内容说明挤占创作区域。
            </p>
          </div>

          <div className="rounded-3xl border border-white/70 bg-white/72 p-4 backdrop-blur-xl">
            <div className="mb-3 flex items-center gap-2 text-indigo-700">
              <GalleryHorizontalEnd className="h-4 w-4" />
              <span className="text-sm font-semibold">当前创作状态</span>
            </div>
            <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-1">
              {summaryItems.map((item) => (
                <div key={item.label} className="rounded-2xl bg-slate-50/80 px-3 py-3">
                  <div className="mb-1 flex items-center gap-2 text-slate-600">
                    <item.icon className="h-4 w-4" />
                    <span className="text-xs font-medium">{item.label}</span>
                  </div>
                  <p className="text-sm font-semibold text-slate-800">{item.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid gap-6 xl:grid-cols-[minmax(0,1.35fr)_320px]">
          <div className="min-w-0">
            <AnimatePresence mode="wait">
              {currentStep === "upload" ? (
                <motion.div
                  key="upload"
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.28 }}
                  className="rounded-[32px] border border-white/70 bg-white/72 p-4 shadow-[0_24px_60px_rgba(15,23,42,0.08)] backdrop-blur-xl sm:p-5"
                >
                  <DyeVatUpload onImageUpload={handleImageUpload} />
                </motion.div>
              ) : null}

              {currentStep === "style" && uploadedImage ? (
                <motion.div
                  key="style"
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.28 }}
                >
                  <StyleSelection
                    onStyleSelect={handleStyleSelect}
                    uploadedImage={uploadedImage}
                    selectedStyle={selectedStyle || undefined}
                  />
                </motion.div>
              ) : null}

              {currentStep === "adjust" ? (
                <motion.div
                  key="adjust"
                  initial={{ opacity: 0, x: 28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -28 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <ParameterAdjustment
                    parameters={parameters}
                    onParametersChange={setParameters}
                    isGenerating={isGenerating}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                    <Button variant="outline" onClick={() => setCurrentStep("style")} className="w-full rounded-xl sm:w-auto">
                      返回选择风格
                    </Button>
                    <Button
                      onClick={handleGeneratePreview}
                      disabled={isGenerating}
                      className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 sm:w-auto"
                    >
                      {isGenerating ? "染制中..." : "开始染制"}
                    </Button>
                  </div>
                </motion.div>
              ) : null}

              {currentStep === "preview" && generatedImage ? (
                <motion.div
                  key="preview"
                  initial={{ opacity: 0, scale: 0.98 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.28 }}
                  className="space-y-5"
                >
                  <PreviewComparison
                    originalImage={uploadedImage}
                    generatedImage={generatedImage}
                    onRegenerate={() => setCurrentStep("adjust")}
                    onDownload={handleDownload}
                  />

                  <div className="flex flex-col gap-3 sm:flex-row sm:justify-between">
                    <Button variant="outline" onClick={() => setCurrentStep("adjust")} className="w-full rounded-xl sm:w-auto">
                      重新调整
                    </Button>
                    <Button
                      onClick={handleRestart}
                      className="w-full rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white hover:from-blue-700 hover:to-indigo-700 sm:w-auto"
                    >
                      再来一次
                    </Button>
                  </div>
                </motion.div>
              ) : null}
            </AnimatePresence>
          </div>

          <div className="min-w-0 xl:sticky xl:top-28 xl:self-start">
            <WorksGallery works={galleryWorks} />
          </div>
        </div>
      </main>

      <BottomNav />
    </div>
  )
}
