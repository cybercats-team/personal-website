import { type ComponentProps } from "react";
import { Avatar } from "@radix-ui/themes";

import { Info } from "@/api/info"
import useAvatar from "@/hooks/useAvatar";

export type InfoAvatarProps = {
  info: Info;
  avatarProps?: Partial<ComponentProps<typeof Avatar>>
}

export default function InfoAvatar({ info, avatarProps }: InfoAvatarProps) {
  const [avatar, fallback] = useAvatar(info);

  return (
    <Avatar
      {...avatarProps}
      src={avatar}
      fallback={fallback}
      size="8"
      radius="full"
    />
  )
}