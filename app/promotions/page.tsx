// import { client } from "@/sanity/lib/client";
// import { urlFor } from "@/sanity/lib/image";
// import Image from "next/image";
// import React from "react";

// async function getPromotionsData() {
//   const query = `*[_type == "promotions"]{
//         coverPhoto,
//         promotionList[]
//     }`;
//   const data = await client.fetch(query, {}, { next: { revalidate: 60 } });

//   return data;
// }

// export default async function page() {
//   const promotions = await getPromotionsData();

//   return (
//     <div className=''>
//       <div className=' overflow-hidden w-full'>
//         <Image
//           src={urlFor(promotions[0].coverPhoto)}
//           width={1000}
//           height={800}
//           alt='Promotion Cover Photo'
//           className='aspect-4/3 md:aspect-video object-cover w-full h-auto'
//         />
//       </div>
//       <h1 className='pt-12 md:pt-24 text-xl md:text-3xl text-zinc-400 text-center mb-4 lg:mb-8 uppercase body-font'>
//         Promotions
//       </h1>
//       <div className=' w-full md:w-[80vw] mx-auto pb-24 px-4 md:px-0'>
//         {promotions[0].promotionList === null ? (
//           <p className=' text-xl md:text-3xl text-center text-zinc-300 mb-4 body-font '>
//             No promotions available at the moment. Stay tuned for exciting
//             offers coming soon!
//           </p>
//         ) : (
//           <div>
//             {promotions[0].promotionList.map((list: any, index: number) => {
//               return (
//                 <div key={index}>
//                   <p className='text-zinc-400 mb-4 body-font'>
//                     {list.itemName}
//                   </p>
//                 </div>
//               );
//             })}
//           </div>
//         )}
//       </div>
//     </div>
//   );
// }

import { client } from "@/sanity/lib/client";
import { urlFor } from "@/sanity/lib/image";
import PromotionsClient from "../components/PromotionsClient";
import HotelPromotion from "../components/HotelPromotion";

async function getPromotionsData() {
  const query = `*[_type == "promotions"] | order(_createdAt desc)[0] {
    title,
    coverPhoto,
    promotionList[] {
      itemName,
      itemImage
    }
  }`;

  return await client.fetch(query, {}, { next: { revalidate: 60 } });
}

export default async function PromotionsPage() {
  const promotion = await getPromotionsData();

  const coverImage = promotion?.coverPhoto
    ? urlFor(promotion.coverPhoto)
    : undefined;

  const items = (promotion?.promotionList ?? []).map((item: any) => ({
    itemName: item.itemName,
    itemImage: item.itemImage ? urlFor(item.itemImage) : undefined,
  }));

  return (
    <div>
      <PromotionsClient
        title={promotion?.title || "Promotions"}
        items={items}
      />
      <HotelPromotion />
    </div>
  );
}
