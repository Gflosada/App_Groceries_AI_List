import { useEffect, useState } from "react";
import type { ImageStyle, StyleProp } from "react-native";
import { Image } from "expo-image";

import { createProductPlaceholderImage } from "@/features/products/product-placeholder";

type ProductImageProps = {
  imageUrl?: string | null | undefined;
  label: string;
  style?: StyleProp<ImageStyle>;
  contentFit?: "cover" | "contain";
};

export function ProductImage({
  imageUrl,
  label,
  style,
  contentFit = "cover"
}: ProductImageProps) {
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
  }, [imageUrl]);

  const source = !imageUrl || hasError
    ? { uri: createProductPlaceholderImage(label) }
    : { uri: imageUrl };

  return (
    <Image
      source={source}
      style={style}
      contentFit={contentFit}
      cachePolicy="memory-disk"
      transition={160}
      onError={() => setHasError(true)}
    />
  );
}
