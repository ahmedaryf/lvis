import { defineField, defineType } from "sanity";

export const promotions = defineType({
  name: "promotions",
  title: "Promotions",
  type: "document",
  fields: [
    defineField({
      name: "title",
      title: "Title",
      type: "string",
    }),
    defineField({
      name: "coverPhoto",
      title: "Cover Photo",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "firstCard",
      title: "First Card",
      type: "object",
      fields: [
        defineField({
          name: "firstCardTitle",
          title: "First Card Title",
          type: "string",
        }),
        defineField({
          name: "firstCardSubtitle",
          title: "First Card Subtitle",
          type: "string",
        }),
        defineField({
          name: "firstCardDescription",
          title: "First Card Description",
          type: "string",
        }),
        defineField({
          name: "firstCardCoverPhoto",
          title: "Card Cover Photo",
          type: "image",
          options: { hotspot: true },
        }),
        defineField({
          name: "firstCardContent",
          title: "First Card Content",
          type: "array",
          of: [
            {
              type: "object",
              fields: [
                defineField({
                  name: "contentTitle",
                  title: "Title",
                  type: "string",
                }),
                defineField({
                  name: "contentDescription",
                  title: "Description",
                  type: "string",
                }),
              ],
            },
          ],
        }),
      ],
    }),
    defineField({
      name: "promotionList",
      title: "Promotion List",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            defineField({
              name: "itemName",
              title: "Item Name",
              type: "string",
              validation: (Rule) => Rule.required(),
            }),
            defineField({
              name: "itemImage",
              title: "Item Image",
              type: "image",
              options: { hotspot: true },
            }),
          ],
        },
      ],
    }),
  ],
});
