import { step } from "@/features/links/animation"
import { LinkList } from "@/features/links/components/link-list"
import { LocationCard } from "@/features/links/components/location-card"
import { ProfileHeader } from "@/features/links/components/profile-header"
import { SocialList } from "@/features/links/components/social-list"
import { tr, type Lang } from "@/features/links/i18n"
import { visibleLinkGroups, visibleSocials, type Data } from "@/features/links/links"
import { visibleLocation } from "@/features/links/location"
import { useDocumentMeta } from "@/features/links/use-document-meta"

export function Profile({ data, lang }: { data: Data; lang: Lang }) {
  const name = tr(data.name, lang) || "Links"
  const bio = tr(data.bio, lang)
  useDocumentMeta(name, bio)

  // Filtered here, inside the error boundary, so a wrong shape shows the error message.
  const groups = visibleLinkGroups(data.links, lang)
  const socials = visibleSocials(data.socials, lang)

  const place = visibleLocation(data.location, lang)
  // The socials enter after the last link row, as they did when the rows were one flat list.
  const rows = groups.reduce((n, g) => n + g.links.length, 0)

  return (
    <>
      <ProfileHeader avatar={data.avatar} name={name} bio={bio} />
      <LinkList lang={lang} groups={groups} />
      <SocialList socials={socials} style={step(rows + 1)}>
        {place && <LocationCard lang={lang} place={place} />}
      </SocialList>
    </>
  )
}
