interface ApiResponse<T> { success: boolean; data: T; }
function ok<T>(data: T): ApiResponse<T> { return { success: true, data }; }
