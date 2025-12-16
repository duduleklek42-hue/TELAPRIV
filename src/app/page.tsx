import { Heart, Globe, Instagram, X as TwitterX, Music2, ChevronUp, Lock, Image, Video, Bookmark, MessageCircle, DollarSign } from "lucide-react"

export default function Home() {
  return (
    <div className="min-h-screen bg-[#f5f1ec]">
      {/* Header */}
      <header className="bg-[#2d2d2d] text-white py-3 px-4 flex items-center justify-between sticky top-0 z-50">
        <div className="w-8"></div>
        <h1 className="text-xl font-semibold tracking-tight">privacy</h1>
        <button className="p-1">
          <Globe className="w-6 h-6" />
        </button>
      </header>

      <div className="max-w-2xl mx-auto">
        {/* Banner Image */}
        <div className="relative w-full h-48 bg-gradient-to-r from-orange-200 to-pink-200">
          <img
            src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&h=400&fit=crop"
            alt="Banner"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Profile Section */}
        <div className="bg-white rounded-t-3xl -mt-6 relative px-6 pt-6 pb-4">
          {/* Profile Picture */}
          <div className="absolute -top-12 left-6">
            <div className="w-24 h-24 rounded-full border-4 border-white bg-white overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop"
                alt="Profile"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex justify-end gap-4 text-sm text-gray-600 mb-12">
            <div className="flex items-center gap-1">
              <Image className="w-4 h-4" />
              <span className="font-medium">134</span>
            </div>
            <div className="flex items-center gap-1">
              <Video className="w-4 h-4" />
              <span className="font-medium">360</span>
            </div>
            <div className="flex items-center gap-1">
              <Heart className="w-4 h-4" />
              <span className="font-medium">187.3K</span>
            </div>
          </div>

          {/* Username */}
          <div className="mb-1">
            <h2 className="text-xl font-semibold flex items-center gap-1">
              feercamppos
              <span className="text-pink-400">💗</span>
            </h2>
          </div>

          <p className="text-gray-600 text-sm mb-2">@feercamppos</p>

          {/* Bio */}
          <div className="mb-3">
            <p className="text-sm">
              <span className="text-red-600">🔴</span> Ao vivo | A fazenda 16, com muitas polêmicas. Conteúdo exclusivo <span className="text-orange-500">🔥</span>
            </p>
          </div>

          <button className="text-orange-500 text-sm font-medium mb-2">Ler mais</button>
          <button className="text-orange-500 text-sm font-medium block mb-4">Ler mais</button>

          {/* Social Icons */}
          <div className="flex gap-4 mb-6">
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Instagram className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <TwitterX className="w-5 h-5" />
            </button>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Music2 className="w-5 h-5" />
            </button>
          </div>

          {/* Assinaturas */}
          <div className="mb-4">
            <h3 className="font-semibold mb-3">Assinaturas</h3>
            <button className="w-full bg-gradient-to-r from-orange-400 to-orange-300 text-white rounded-full py-3 px-6 flex items-center justify-between hover:opacity-90 transition">
              <span className="font-medium">1 mês</span>
              <span className="font-semibold">R$ 19,90</span>
            </button>
          </div>

          {/* Promoções */}
          <div className="mb-6">
            <button className="w-full flex items-center justify-between mb-3">
              <h3 className="font-semibold">Promoções</h3>
              <ChevronUp className="w-5 h-5 text-gray-400" />
            </button>

            <div className="space-y-3">
              <button className="w-full bg-gradient-to-r from-orange-400 to-orange-300 text-white rounded-full py-3 px-6 flex items-center justify-between hover:opacity-90 transition">
                <span className="font-medium">3 meses (10% off )</span>
                <span className="font-semibold">R$ 53,73</span>
              </button>

              <button className="w-full bg-gradient-to-r from-orange-400 to-orange-300 text-white rounded-full py-3 px-6 flex items-center justify-between hover:opacity-90 transition">
                <span className="font-medium">6 meses (10% off )</span>
                <span className="font-semibold">R$ 107,46</span>
              </button>
            </div>
          </div>

          {/* Tabs */}
          <div className="flex border-b border-gray-200">
            <button className="flex-1 py-3 text-center border-b-2 border-orange-500 text-orange-500 font-medium flex items-center justify-center gap-2">
              <Image className="w-4 h-4" />
              <span>503 Postagens</span>
            </button>
            <button className="flex-1 py-3 text-center text-gray-600 font-medium flex items-center justify-center gap-2">
              <Video className="w-4 h-4" />
              <span>494 Mídias</span>
            </button>
          </div>
        </div>

        {/* Post Card */}
        <div className="bg-white mx-4 rounded-2xl p-4 mb-4">
          {/* Post Header */}
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full overflow-hidden">
                <img
                  src="https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&h=200&fit=crop"
                  alt="Profile"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="font-semibold text-sm flex items-center gap-1">
                  feercamppos
                  <span className="text-pink-400">💗</span>
                </p>
                <p className="text-gray-600 text-xs">@feercamppos</p>
              </div>
            </div>
            <button className="p-2">
              <div className="flex flex-col gap-0.5">
                <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
                <div className="w-1 h-1 bg-gray-700 rounded-full"></div>
              </div>
            </button>
          </div>

          {/* Locked Content */}
          <div className="relative bg-gradient-to-br from-orange-100 to-pink-100 rounded-xl h-80 flex items-center justify-center mb-3">
            <div className="text-center">
              <Lock className="w-16 h-16 text-gray-400 mx-auto mb-4" strokeWidth={1.5} />
              <div className="flex items-center justify-center gap-4 text-sm text-gray-600">
                <div className="flex items-center gap-1">
                  <Image className="w-4 h-4" />
                  <span>134</span>
                </div>
                <div className="flex items-center gap-1">
                  <Video className="w-4 h-4" />
                  <span>360</span>
                </div>
                <div className="flex items-center gap-1">
                  <Heart className="w-4 h-4" />
                  <span>187.3K</span>
                </div>
              </div>
            </div>
          </div>

          {/* Post Actions */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-4">
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <Heart className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <MessageCircle className="w-6 h-6" />
              </button>
              <button className="p-2 hover:bg-gray-100 rounded-full">
                <DollarSign className="w-6 h-6" />
              </button>
            </div>
            <button className="p-2 hover:bg-gray-100 rounded-full">
              <Bookmark className="w-6 h-6" />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
