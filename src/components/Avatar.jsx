import { useId } from "react";
import { avatars } from "../profile";
export default function Avatar({ id, className = "" }) {
  const clip = useId();
  const person = avatars.find((avatar) => avatar.id === id) || avatars[0];
  const { background, skin, hair, shirt, style } = person;
  return (
    <svg
      className={"illustrated-avatar " + className}
      viewBox="0 0 100 100"
      fill="none"
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <clipPath id={clip}>
          <circle cx="50" cy="50" r="50" />
        </clipPath>
      </defs>
      <g clipPath={"url(#" + clip + ")"}>
        <circle cx="50" cy="50" r="50" fill={background} />
        <circle cx="77" cy="22" r="12" fill="#FFFFFF" opacity=".12" />
        {style === "ponytail" && (
          <path d="M61 25C96 10 91 69 75 74C82 53 68 44 61 37Z" fill={hair} />
        )}
        {style === "waves" && (
          <path
            d="M26 51C18 28 35 17 50 20C72 15 85 41 74 55C86 70 69 80 57 73L29 74C17 67 19 60 26 51Z"
            fill={hair}
          />
        )}
        {style === "curls" && (
          <g fill={hair}>
            <circle cx="32" cy="32" r="13" />
            <circle cx="47" cy="23" r="13" />
            <circle cx="62" cy="26" r="14" />
            <circle cx="71" cy="39" r="12" />
            <circle cx="28" cy="48" r="12" />
            <circle cx="71" cy="54" r="13" />
          </g>
        )}
        {style === "braid" && (
          <g fill={hair}>
            <ellipse cx="70" cy="58" rx="9" ry="12" />
            <ellipse cx="73" cy="73" rx="8" ry="10" />
            <ellipse cx="72" cy="86" rx="6" ry="9" />
          </g>
        )}
        <path d="M13 105C15 78 29 70 50 70C72 70 86 79 89 105Z" fill={shirt} />
        <path d="M40 61V75C44 85 57 85 62 75L59 61Z" fill={skin} />
        <path
          d="M40 63C46 71 54 72 60 66L59 61H40Z"
          fill="#361B46"
          opacity=".12"
        />
        <path
          d="M30 42C29 24 69 21 70 42L68 55C66 67 57 73 50 73C39 72 32 64 31 54Z"
          fill={skin}
        />
        <ellipse cx="30" cy="49" rx="4" ry="6" fill={skin} />
        <ellipse cx="70" cy="49" rx="4" ry="6" fill={skin} />
        {style === "bun" && (
          <>
            <circle cx="62" cy="19" r="13" fill={hair} />
            <path
              d="M28 45C23 17 63 14 72 36L71 47L59 34C51 43 41 41 30 48Z"
              fill={hair}
            />
            <path
              d="M57 29L68 30"
              stroke="#F6C43E"
              strokeWidth="3"
              strokeLinecap="round"
            />
          </>
        )}
        {style === "curls" && (
          <path
            d="M29 42C26 28 38 21 49 23C67 21 73 33 71 45L60 36L53 40L45 34L36 42Z"
            fill={hair}
          />
        )}
        {style === "ponytail" && (
          <>
            <path
              d="M28 46C24 18 59 13 71 33L72 46C61 44 57 34 57 32C49 42 36 38 28 46Z"
              fill={hair}
            />
            <path
              d="M68 28L74 29"
              stroke="#F52C70"
              strokeWidth="4"
              strokeLinecap="round"
            />
          </>
        )}
        {style === "short" && (
          <path
            d="M26 55C19 20 42 16 54 20C71 17 80 35 72 54L63 43L61 31C51 42 41 43 32 44L32 57Z"
            fill={hair}
          />
        )}
        {style === "waves" && (
          <path
            d="M26 46C20 19 61 12 73 35L72 49C61 43 61 34 58 31C50 42 37 36 26 46Z"
            fill={hair}
          />
        )}
        {style === "braid" && (
          <path
            d="M27 45C24 17 62 14 72 35V47L62 40L57 29C51 39 40 42 27 45Z"
            fill={hair}
          />
        )}
        <path
          d="M39 50L43 50M58 50L62 50"
          stroke="#361B46"
          strokeWidth="2"
          strokeLinecap="round"
        />
        <path
          d="M47 62Q51 65 55 61"
          stroke="#843B83"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <path
          d="M51 52L49 57H52"
          stroke="#361B46"
          strokeOpacity=".22"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {style === "short" && (
          <g stroke="#361B46" strokeWidth="1.6">
            <rect x="34" y="45" width="13" height="11" rx="4" />
            <rect x="54" y="45" width="13" height="11" rx="4" />
            <path d="M47 49H54" />
          </g>
        )}
        <path
          d="M28 83L32 99M72 83L69 99"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeOpacity=".23"
          strokeLinecap="round"
        />
        <path
          d="M35 77Q50 94 66 77"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeOpacity=".45"
        />
      </g>
    </svg>
  );
}
