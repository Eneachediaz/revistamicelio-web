import { defineCollection } from "astro:content";
import { z } from "astro/zod";
import { glob } from "astro/loaders";

/* ─────────────────────────────────────────────────────────────
   Conteo de palabras: opcional. El panel no lo pide; si está en el
   frontmatter, no puede superar el tope del tipo.
   ───────────────────────────────────────────────────────────── */
const wordCountUpTo = (max: number) =>
  z
    .number()
    .int()
    .nonnegative()
    .max(max, { message: `Excede el máximo de ${max} palabras` })
    .optional();

/* ─────────────────────────────────────────────────────────────
   publicaciones: base compartida + discriminator por 'tipo'
   ───────────────────────────────────────────────────────────── */
const basePublication = z.object({
  titulo: z.string(),
  autor: z.string(),
  fecha: z.coerce.date(),
  resumen: z.string().optional(),
  portada: z.string().optional(),
});

const publicaciones = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/publicaciones" }),
  schema: z.discriminatedUnion("tipo", [
    z.object({
      tipo: z.literal("resena"),
      ...basePublication.shape,
      wordCount: wordCountUpTo(2500),
    }),
    z.object({
      tipo: z.literal("ensayoAcademico"),
      ...basePublication.shape,
      citas: z.enum(["MLA", "APA"]),
      wordCount: wordCountUpTo(8000),
    }),
    z.object({
      tipo: z.literal("ensayoNarrativo"),
      ...basePublication.shape,
      wordCount: wordCountUpTo(3500),
    }),
    z.object({
      tipo: z.literal("entrevista"),
      ...basePublication.shape,
      wordCount: wordCountUpTo(5000),
    }),
    z.object({
      tipo: z.literal("narrativa"),
      ...basePublication.shape,
      wordCount: wordCountUpTo(3000),
    }),
    z.object({
      tipo: z.literal("poesia"),
      ...basePublication.shape,
      paginas: z.number().int().positive().max(5, {
        message: "Poesía: máximo 5 páginas",
      }),
    }),
    z.object({
      tipo: z.literal("traduccion"),
      ...basePublication.shape,
      original: z.url(),
      derechos: z.string().min(3),
    }),
  ]),
});

/* ─────────────────────────────────────────────────────────────
   listas: 4 categorías bibliográficas (un hub fijo por categoría)
   ───────────────────────────────────────────────────────────── */
const listas = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/listas" }),
  schema: z.object({
    titulo: z.string(),
    categoria: z.enum([
      "animales-no-humanos",
      "naturaleza-ambiente",
      "fabulacion-especulativa",
      "cli-fi-latinoamericano",
    ]),
    descripcion: z.string().optional(),
    conceptos: z.array(z.string()).default([]),
  }),
});

/* ─────────────────────────────────────────────────────────────
   subtemas: sub-listas dentro de cada categoría (Wix sub-pages)
   ───────────────────────────────────────────────────────────── */
const subtemas = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/subtemas" }),
  schema: z.object({
    categoria: z.enum([
      "animales-no-humanos",
      "naturaleza-ambiente",
      "fabulacion-especulativa",
      "cli-fi-latinoamericano",
    ]),
    titulo: z.string(),
    subtema: z.string(),
    descripcion: z.string().optional(),
    orden: z.number().int().default(0),
  }),
});

/* ─────────────────────────────────────────────────────────────
   sesiones: s-Lab
   ───────────────────────────────────────────────────────────── */
const sesiones = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/sesiones" }),
  schema: z.object({
    titulo: z.string(),
    fecha: z.coerce.date(),
    descripcion: z.string().optional(),
    facilitador: z.string().optional(),
    participantes: z.array(z.string()).default([]),
    ejes: z.array(z.string()).default([]),
  }),
});

/* ─────────────────────────────────────────────────────────────
   pages: contenido MDX de páginas estáticas
   ───────────────────────────────────────────────────────────── */
const pages = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/pages" }),
  schema: z.object({
    titulo: z.string(),
    descripcion: z.string().optional(),
  }),
});

export const collections = {
  publicaciones,
  listas,
  subtemas,
  sesiones,
  pages,
};
