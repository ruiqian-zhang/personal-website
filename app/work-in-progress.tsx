"use client";

import { Text, useLanguage } from "./language";
export function WorkInProgress() {
  const { t } = useLanguage();
  return (
<div className="blog-placeholder">
        <svg className="blog-cat" viewBox="0 0 320 220" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" role="img" aria-labelledby="cat-title">
          <title id="cat-title">{t("A hand-drawn cat playing with a ball of yarn")}</title>
          {/* A loose, slightly uneven outline keeps the drawing simple. */}
          <path d="M78 159C48 164 41 143 49 126C55 113 67 120 62 130C56 142 65 148 81 143" />
          <path d="M83 151C72 121 85 99 111 99C126 99 140 110 148 128" />
          <path d="M144 112C130 103 132 88 139 79L137 54L158 68C166 64 174 64 181 67L200 52L198 82C209 98 201 114 185 120" />
          <path d="M146 77L145 67L154 73M184 73L193 64L191 79" />
          <path d="M148 91L153 93M181 93L186 91M164 100L168 102L172 99M168 102L168 107M168 107Q162 112 158 107M168 107Q174 112 178 107" />
          <path d="M143 102L124 99M144 108L127 111M191 103L211 100M190 109L207 113" />
          <path d="M113 133C102 148 108 162 126 163L157 163C165 163 166 153 157 151L140 149" />
          <path d="M180 121C180 134 190 138 202 137L218 131C228 127 233 138 222 143L203 152C190 158 176 151 168 140" />
          <path d="M83 151C85 164 98 170 114 168M149 156L149 162M155 155L155 161M218 133L221 139" />
          <path d="M242 145C251 130 275 133 283 148C292 165 279 183 262 183C243 183 233 163 242 145Z" />
          <path d="M245 143C259 143 275 155 280 171M240 152C253 151 270 164 274 179M250 137C245 153 251 174 262 182M267 137C258 147 254 162 257 177M280 144C269 149 265 158 265 166" />
          <path d="M243 174C226 184 210 179 214 168C219 155 237 164 229 175C218 190 180 179 172 187" />
        </svg>
        <p><Text>{"Work in progress"}</Text></p>
      </div>
  );
}

