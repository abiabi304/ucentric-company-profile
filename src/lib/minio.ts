import { Client } from "minio";

const globalForMinio = globalThis as unknown as {
  minio?: Client;
};

function createMinioClient() {
  const endpoint = process.env.S3_ENDPOINT ?? "localhost";
  const normalizedEndpoint = endpoint.replace(/^https?:\/\//, "");

  return new Client({
    endPoint: normalizedEndpoint,
    useSSL: endpoint.startsWith("https://"),
    accessKey: process.env.S3_ACCESS_KEY ?? "",
    secretKey: process.env.S3_SECRET_KEY ?? "",
  });
}

export const minio = globalForMinio.minio ?? createMinioClient();
export const minioBucketName = process.env.S3_BUCKET_NAME ?? "";

if (process.env.NODE_ENV !== "production") {
  globalForMinio.minio = minio;
}
