// Bloco "Agency Hero Section" (ShadcnSpace, licença MIT), encontrado no 21st.dev
// (https://21st.dev/@shadcnspace/components/hero-01) e adaptado ao RoiGo:
// cn do pacote "cn", shadcn com Base UI, ícones Lucide, tokens de tema e textos em PT-BR.
import { Aperture, Box, Feather, Hexagon, Orbit, Triangle } from "lucide-react"

import BrandSlider, { type BrandList } from "./brand-slider"
import Header, { type NavigationSection } from "./header"
import HeroSection, { type AvatarList } from "./hero"

export const navigationData: NavigationSection[] = [
  { title: "Início", href: "#inicio", isActive: true },
  { title: "Serviços", href: "#servicos" },
  { title: "Cases", href: "#cases" },
  { title: "Equipe", href: "#equipe" },
  { title: "Planos", href: "#planos" },
  { title: "Contato", href: "#contato" },
]

// Dados de exemplo: troque pelos clientes reais.
const avatarList: AvatarList[] = [
  { initials: "AL", name: "Ana Lima" },
  { initials: "BR", name: "Bruno Rocha" },
  { initials: "CS", name: "Carla Souza" },
  { initials: "DM", name: "Diego Melo" },
]

const brandList: BrandList[] = (
  [
    ["Aurora", Aperture],
    ["Vértice", Triangle],
    ["Órbita", Orbit],
    ["Pluma", Feather],
    ["Hexa", Hexagon],
    ["Cubo", Box],
  ] as const
).map(([name, Icon]) => ({
  name,
  logo: <Icon aria-hidden className="size-5" />,
}))

export { Header as AgencyHeader }

/** Hero + faixa de logos. O header fica no topo da página, fora deste bloco. */
export default function AgencyHeroSection() {
  return (
    <>
      <HeroSection avatarList={avatarList} />
      <BrandSlider brandList={brandList} />
    </>
  )
}
