import type { KitComponentContract } from './contract'
import type { KitId } from '../kits'
import { FlatKit } from './flat'
import { SkeuoKit } from './skeuo'
import { NeumoKit } from './neumo'
import { GlassKit } from './glass'
import { BrutalKit } from './brutal'

export const kitComponents: Record<KitId, KitComponentContract> = {
  flat: FlatKit,
  skeuo: SkeuoKit,
  neumo: NeumoKit,
  glass: GlassKit,
  brutal: BrutalKit,
}
