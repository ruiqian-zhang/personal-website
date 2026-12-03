"use client";

import { useLanguage } from "./language";

export function SleepingOwl() {
  const { t } = useLanguage();
  return (
    <svg className="empty-page-drawing" viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-labelledby="sleeping-owl-title">
      <title id="sleeping-owl-title">{t("A hand-drawn snoozing owl perched on a tree branch")}</title>
      <path d="M106 100C100 78 106 56 122 47L119 33L137 41C150 36 169 37 181 43L198 35L195 53C208 66 212 84 205 103" />
      <path d="M108 91C98 111 102 140 116 154C135 173 172 174 192 156C208 142 214 114 205 94" />
      <path d="M155 65C142 49 119 55 116 75C110 96 133 111 156 123C177 111 201 96 198 77C197 57 173 50 155 65Z" />
      <path d="M125 81Q134 91 143 81M170 81Q179 91 188 81" />
      <path d="M126 85L123 88M141 85L144 88M171 85L168 88M186 85L189 88" />
      <path d="M150 94L156 104L162 94Q156 90 150 94Z" />
      <path d="M112 108C109 125 117 145 130 152C135 140 131 124 123 114M199 109C202 128 194 146 182 153C177 139 182 122 189 115" />
      <path d="M144 133L148 137L152 133M158 143L162 147L166 143M151 153L155 156L159 153" opacity=".65" />
      <path d="M136 168L135 176M143 170L143 176M169 170L168 177M176 167L176 176" />
      <path d="M38 184C94 177 148 179 199 176C230 175 258 166 284 159M39 190C97 185 149 188 201 183C232 181 261 174 285 167" />
      <path d="M222 178L239 194L258 201M229 176L243 188L259 194M248 170L255 151L268 141" />
      <path d="M258 150C256 135 270 126 279 128C277 140 270 148 258 150Z" />
      <path d="M72 180L62 169M84 180L78 172" opacity=".5" />
      <path d="M220 68L234 68L221 82L236 82M243 43L252 43L244 53L254 53" opacity=".55" />
    </svg>
  );
}
