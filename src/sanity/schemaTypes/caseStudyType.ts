import { defineField, defineType, defineArrayMember } from 'sanity'
import { ProjectsIcon } from '@sanity/icons'

export const caseStudyType = defineType({
    name: 'caseStudy',
    title: 'Case Studies',
    type: 'document',
    icon: ProjectsIcon,
    fields: [
        defineField({
            name: 'title',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'year',
            type: 'string',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'description',
            type: 'text',
            validation: (rule) => rule.required(),
        }),
        defineField({
            name: 'stack',
            type: 'array',
            of: [defineArrayMember({ type: 'string' })],
        }),
        defineField({
            name: 'liveUrl',
            type: 'url',
            validation: (rule) => rule.uri({ allowRelative: true, scheme: ['http', 'https'] }),
        }),
        defineField({
            name: 'sourceUrl',
            type: 'url',
            validation: (rule) => rule.uri({ allowRelative: true, scheme: ['http', 'https'] }),
        }),
        defineField({
            name: 'relatedPost',
            title: 'Related Post',
            description: 'Adds a button to this blog post. It shows up once the post is published.',
            type: 'reference',
            to: [{ type: 'post' }],
            // Weak, so a case study can be published while its post is still a draft
            weak: true,
        }),
        defineField({
            name: 'logo',
            description: 'Optional. Tiles are dark or light depending on their place and the theme. If you add one version, it is used on both.',
            type: 'object',
            fields: [
                defineField({
                    name: 'onDark',
                    title: 'Logo for dark tiles',
                    description: 'A light-colored logo. SVG works best.',
                    type: 'image',
                }),
                defineField({
                    name: 'onLight',
                    title: 'Logo for light tiles',
                    description: 'A dark-colored logo. SVG works best.',
                    type: 'image',
                }),
                defineField({
                    name: 'alt',
                    title: 'Alternative text',
                    description: 'Read aloud by screen readers, such as "Acme logo".',
                    type: 'string',
                    validation: (rule) => rule.custom((value, context) => {
                        const logo = context.parent as { onDark?: { asset?: unknown }; onLight?: { asset?: unknown } } | undefined

                        return !value && (logo?.onDark?.asset || logo?.onLight?.asset) ? 'Alt text is required when a logo is present' : true
                    }),
                }),
            ],
        }),
        defineField({
            name: 'order',
            type: 'number',
            title: 'Display Order',
            initialValue: 0,
        }),
    ],
    orderings: [
        {
            title: 'Display Order',
            name: 'orderAsc',
            by: [{ field: 'order', direction: 'asc' }],
        },
    ],
    preview: {
        select: {
            title: 'title',
            subtitle: 'year',
        },
    },
})
