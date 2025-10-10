import { NextResponse } from "next/server";

export function createSuccessResponse(
  data: any,
  message = "Success",
  status = 200
) {
  return NextResponse.json(
    {
      success: true,
      message,
      data,
    },
    { status }
  );
}

export function createErrorResponse(
  message = "Something went wrong",
  status = 400
) {
  return NextResponse.json(
    {
      success: false,
      message,
    },
    { status }
  );
}
