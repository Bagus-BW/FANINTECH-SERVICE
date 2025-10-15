export class ApiResponse {
  static success(
    data: unknown = null,
    message: string = "Success",
    code: number = 200
  ) {
    return {
      success: true,
      code,
      status: getStatusText(code),
      message,
      data,
    };
  }

  static successWithPagination(
    data: unknown[],
    page: number,
    size: number,
    totalItems: number,
    message: string = "Success",
    code: number = 200
  ) {
    const totalPages = Math.ceil(totalItems / size) || 1;
    return {
      success: true,
      code,
      status: getStatusText(code),
      message,
      data,
      pagination: {
        page,
        size,
        total_pages: totalPages,
        total_items: totalItems,
      },
    };
  }

  static error(
    message: string = "Error",
    errors: { field: string; message: string }[] = [],
    code: number = 400
  ) {
    return {
      success: false,
      code,
      status: getStatusText(code),
      message,
      errors,
      data: null,
    };
  }
}

function getStatusText(code: number) {
  const statusMap: Record<number, string> = {
    200: "OK",
    201: "Created",
    400: "Bad Request",
    401: "Unauthorized",
    403: "Forbidden",
    404: "Not Found",
    500: "Internal Server Error",
  };
  return statusMap[code] || "Unknown";
}
