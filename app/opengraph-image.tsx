import { ImageResponse } from "next/og";

export const alt = "PAL-DUNAMIS Driving School — Professional Driving Education in Abuja";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          alignItems: "center",
          background: "#171717",
          color: "#FFFFFF",
          fontFamily: "Arial",
          padding: "60px",
        }}
      >
        <div
          style={{
            display: "flex",
            width: "100px",
            height: "100px",
            borderRadius: "20px",
            background: "#C82026",
            alignItems: "center",
            justifyContent: "center",
            fontSize: "64px",
            fontWeight: 800,
            marginBottom: "30px",
          }}
        >
          P
        </div>

        <div
          style={{
            fontSize: "54px",
            fontWeight: 800,
            letterSpacing: "2px",
          }}
        >
          PAL-DUNAMIS
        </div>

        <div
          style={{
            fontSize: "28px",
            color: "#C82026",
            fontWeight: 700,
            marginTop: "12px",
          }}
        >
          DRIVING SCHOOL
        </div>

        <div
          style={{
            fontSize: "25px",
            color: "#D1D5DB",
            marginTop: "35px",
          }}
        >
          Professional Driving Education in Abuja
        </div>

        <div
          style={{
            width: "100px",
            height: "6px",
            background: "#C82026",
            marginTop: "35px",
            borderRadius: "10px",
          }}
        />
      </div>
    ),
    { ...size }
  );
}