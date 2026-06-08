"use client";

import { Heart } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useFavorites } from "@/hooks/useFavorites";

interface FavoriteButtonProps {
  type: "course" | "cifra";
  id: string;
}

export function FavoriteButton({ type, id }: FavoriteButtonProps) {
  const { isFavorite, toggleFavorite } = useFavorites();
  const active = isFavorite(type, id);

  return (
    <Button variant={active ? "primary" : "secondary"} onClick={() => toggleFavorite(type, id)}>
      <Heart size={18} fill={active ? "currentColor" : "none"} />
      {active ? "Favorito" : "Favoritar"}
    </Button>
  );
}
