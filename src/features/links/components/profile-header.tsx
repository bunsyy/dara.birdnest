import { step } from "@/features/links/animation"

export function ProfileHeader({
  avatar,
  name,
  bio,
}: {
  avatar?: string
  name: string
  bio: string
}) {
  return (
    <>
      {avatar && <img className="avatar mx-auto mb-5 block h-auto w-24" src={avatar} alt={name} />}
      <h1 className="mb-2 font-display text-[clamp(26px,7vw,30px)] leading-tight font-bold tracking-[-0.02em] wrap-anywhere hyphens-auto text-heading">
        {name}
      </h1>
      {bio && (
        <p
          className="lead mx-auto mb-6 max-w-[40ch] text-base whitespace-pre-line text-muted-foreground"
          style={step(0)}
        >
          {bio}
        </p>
      )}
    </>
  )
}
