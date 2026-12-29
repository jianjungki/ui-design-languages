#!/usr/bin/env python3
"""Check a foreground/background pair against WCAG contrast thresholds."""

import argparse
import json
import re
import sys


def parse_color(value):
    color = value.strip()
    match = re.fullmatch(r"#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})", color)
    if not match:
        raise ValueError(f"Expected #rgb or #rrggbb, got {value!r}")
    digits = match.group(1)
    if len(digits) == 3:
        digits = "".join(character * 2 for character in digits)
    return tuple(int(digits[index:index + 2], 16) for index in (0, 2, 4))


def luminance(rgb):
    channels = []
    for value in rgb:
        channel = value / 255
        channels.append(channel / 12.92 if channel <= 0.04045 else ((channel + 0.055) / 1.055) ** 2.4)
    red, green, blue = channels
    return 0.2126 * red + 0.7152 * green + 0.0722 * blue


def contrast_ratio(first, second):
    lighter, darker = sorted((luminance(first), luminance(second)), reverse=True)
    return (lighter + 0.05) / (darker + 0.05)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("foreground")
    parser.add_argument("background")
    parser.add_argument("--large", action="store_true", help="Use the 3:1 threshold for large text")
    args = parser.parse_args()
    try:
        ratio = contrast_ratio(parse_color(args.foreground), parse_color(args.background))
    except ValueError as error:
        parser.error(str(error))
    threshold = 3.0 if args.large else 4.5
    passed = ratio >= threshold
    print(json.dumps({"foreground": args.foreground, "background": args.background, "ratio": round(ratio, 2), "required": threshold, "passes": passed}))
    return 0 if passed else 1


if __name__ == "__main__":
    sys.exit(main())
