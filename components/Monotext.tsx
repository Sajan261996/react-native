import React from 'react';
import { Text, TextProps } from './Themed';

export function MonoText({ style, ...rest }: TextProps) {
  return (
    <Text
      {...rest}
      style={[{ fontFamily: 'SpaceMono' }, style]}
    />
  );
}
