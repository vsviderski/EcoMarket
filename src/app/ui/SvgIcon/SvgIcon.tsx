import type { FC } from 'react'

import { HeartIcon, ShareIcon } from './icons'

export const SvgIcon: FC<{
  icon: 'Heart' | 'Share'
  fill?: string
  stroke?: string
  size?: number
}> = ({ icon, fill, stroke, size = 22 }) => {
  if (icon === 'Heart') {
    return <HeartIcon fill={fill} stroke={stroke} size={size} />
  }
  return <ShareIcon stroke={fill} size={size} />
}
