import { z } from 'astro/zod'
import data from '../content/site.json'

const schema = z.object({
  maintenance: z
    .object({
      actif: z.boolean().default(false),
      message: z.string().trim().min(1).catch('Projet en gestation'),
    })
    .default({ actif: false, message: 'Projet en gestation' }),
  email: z.string().email(),
  siteUrl: z.string().url(),
  zone: z.string().min(1),
  baseline: z.string().min(1),
  mentionLegale: z.string().min(1),
  mentionSmd: z.string().min(1),
  reservationZdtheque: z.string().url(),
  reservationAteliers: z.string().url(),
})

export const site = schema.parse(data)
