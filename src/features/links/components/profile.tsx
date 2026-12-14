import { step } from "@/features/links/animation"
import { LinkList } from "@/features/links/components/link-list"
import { LocationCard } from "@/features/links/components/location-card"
import { ProfileHeader } from "@/features/links/components/profile-header"
import { SocialList } from "@/features/links/components/social-list"
import { tr, type Lang } from "@/features/links/i18n"
import { visibleLinks, visibleSocials, type Data } from "@/features/links/links"
import { visibleLocation } from "@/features/links/location"
import { useDocumentMeta } from "@/features/links/use-document-meta"

export function Profile({ data, lang }: { data: Data; lang: Lang }) {
  const name = tr(data.name, lang) || "Links"
  const bio = tr(data.bio, lang)
  useDocumentMeta(name, bio)

  // Filtered here, inside the error boundary, so a wrong shape shows the error message.
  const links = visibleLinks(data.links, lang)
  const socials = visibleSocials(data.socials, lang)

  const place = visibleLocation(data.location, lang)

  return (
    <>
      <ProfileHeader avatar={data.avatar} name={name} bio={bio} />
      <LinkList lang={lang} links={links} />
      <SocialList socials={socials} style={step(links.length + 1)}>
        {place && <LocationCard lang={lang} place={place} />}
      </SocialList>
    </>
  )
}
