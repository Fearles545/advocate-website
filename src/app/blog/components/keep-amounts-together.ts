const GAP_INSIDE_AMOUNT = /(\d|млрд|млн)\s+(?=\d{3}(?!\d)|грн|млрд|млн)/g;

/**
 * Joins the parts of a money amount such as «9 984 грн» or «96,7 млрд грн» with non-breaking
 * spaces, so a narrow table cell or a line end never splits it. Only text
 * between tags changes: attribute values, such as SVG path data, stay as
 * they are.
 */
export function keepAmountsTogether(html: string): string {
  return html
    .split(/(<[^>]*>)/)
    .map((part) =>
      part.startsWith('<') ? part : part.replace(GAP_INSIDE_AMOUNT, '$1 ')
    )
    .join('');
}
