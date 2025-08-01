import React from 'react';
import { Heart } from 'lucide-react';

type CardProps = {
  imagem: string;
  text: string;
  price: string;
};

export default function Card({ imagem, text, price }: CardProps) {
  return (
    <div className="w-40 rounded-2xl bg-neutral-100 p-2.5 shadow-[0px_4px_4px_0px_rgba(0,0,0,0.08)] flex flex-col gap-2">
      <img className="h-32 w-full self-stretch rounded-2xl object-cover" src={imagem} alt={text} />
      <div className="self-stretch flex items-center justify-between">
        <div className="flex flex-col items-start">
          <div className="text-sm text-zinc-800">{text}</div>
          <div className="text-base font-bold text-zinc-800">{price}</div>
        </div>
        <button type="button" aria-label="Adicionar ao carrinho" className="w-6 h-6 text-zinc-800">
            <Heart />
        </button>
      </div>
    </div>
  );
}
