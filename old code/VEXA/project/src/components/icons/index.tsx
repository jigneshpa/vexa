import React from "react";

export const MessageIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="24"
    height="24"
    viewBox="0 0 24 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M21 15C21 15.5304 20.7893 16.0391 20.4142 16.4142C20.0391 16.7893 19.5304 17 19 17H7L3 21V5C3 4.46957 3.21071 3.96086 3.58579 3.58579C3.96086 3.21071 4.46957 3 5 3H19C19.5304 3 20.0391 3.21071 20.4142 3.58579C20.7893 3.96086 21 4.46957 21 5V15Z"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const PhoneIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M2.5651 2.22709L5.1651 1.62709C5.4476 1.56209 5.7376 1.70959 5.8526 1.97459L7.0526 4.77459C7.1576 5.01959 7.0876 5.30709 6.8801 5.47459L5.3651 6.71459C6.2651 8.63209 7.8376 10.2271 9.7951 11.1446L11.0351 9.62959C11.2051 9.42209 11.4901 9.35209 11.7351 9.45709L14.5351 10.6571C14.8026 10.7746 14.9501 11.0646 14.8851 11.3471L14.2851 13.9471C14.2226 14.2171 13.9826 14.4121 13.7001 14.4121C7.2976 14.4121 2.1001 9.22459 2.1001 2.81209C2.1001 2.53209 2.2926 2.28959 2.5651 2.22709Z"
      fill="currentColor"
      stroke="currentColor"
      strokeWidth="0.025"
    />
  </svg>
);

export const ChevronDownIcon: React.FC<React.SVGProps<SVGSVGElement>> = (
  props,
) => (
  <svg
    width="17"
    height="17"
    viewBox="0 0 17 17"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <path
      d="M4.5 6.01221L8.5 10.0122L12.5 6.01221"
      stroke="currentColor"
      strokeWidth="1.33333"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const USFlagIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  <svg
    width="25"
    height="25"
    viewBox="0 0 25 25"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    {...props}
  >
    <g clipPath="url(#clip0_us_flag)">
      <path d="M-3.5 0.012207H28.5V24.0122H-3.5" fill="#BD3D44" />
      <path
        d="M-3.5 2.77734H28.5H-3.5ZM-3.5 6.46234H28.5H-3.5ZM-3.5 10.1623H28.5H-3.5ZM-3.5 13.8623H28.5H-3.5ZM-3.5 17.5623H28.5H-3.5ZM-3.5 21.2623H28.5H-3.5Z"
        fill="#612A74"
      />
      <path
        d="M-3.5 2.77734H28.5M-3.5 6.46234H28.5M-3.5 10.1623H28.5M-3.5 13.8623H28.5M-3.5 17.5623H28.5M-3.5 21.2623H28.5"
        stroke="white"
        strokeWidth="1.85"
      />
      <path d="M-3.5 0.012207H14.74V12.9372H-3.5" fill="#192F5D" />
    </g>
    <defs>
      <clipPath id="clip0_us_flag">
        <rect
          width="32"
          height="24"
          fill="white"
          transform="translate(-3.5 0.012207)"
        />
      </clipPath>
    </defs>
  </svg>
);
