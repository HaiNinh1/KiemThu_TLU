import { type ApiResponse, api } from "@/api/client";
import { trainingCourseKeys } from "@/features/training-courses/api";
import type { PaginatedResponse, ParticipationStatusCode } from "@hrms/shared";
import { queryOptions, useMutation, useQueryClient } from "@tanstack/react-query";

// ---------------------------------------------------------------------------
// Query keys
// ---------------------------------------------------------------------------

export const myTrainingKeys = {
  all: ["my-training"] as const,
  lists: () => [...myTrainingKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...myTrainingKeys.lists(), params] as const,
  availableLists: () => [...myTrainingKeys.all, "available-list"] as const,
  availableList: (params: Record<string, unknown>) =>
    [...myTrainingKeys.availableLists(), params] as const,
  courseDetail: (courseId: string) => [...myTrainingKeys.all, "course-detail", courseId] as const,
};

// ---------------------------------------------------------------------------
// Types (matching backend response shape)
// ---------------------------------------------------------------------------

export interface MyTrainingRow {
  registrationId: string;
  courseId: string;
  courseName: string;
  courseTypeName: string | null;
  trainingFrom: string;
  trainingTo: string;
  location: string | null;
  courseStatus: string;
  participationStatus: string;
  registeredAt: string;
  cost: string | null;
  registrationLimit: number | null;
  registrationCount: number;
}

export interface MyAvailableTrainingRow {
  id: string;
  courseName: string;
  courseTypeId: string;
  trainingFrom: string;
  trainingTo: string;
  location: string | null;
  status: string;
}

export interface MyTrainingCourseDetail {
  id: string;
  courseName: string;
  courseTypeId: string;
  trainingFrom: string;
  trainingTo: string;
  location: string | null;
  cost: string | null;
  commitment: string | null;
  certificateName: string | null;
  certificateType: string | null;
  registrationFrom: string | null;
  registrationTo: string | null;
  registrationLimit: number | null;
  status: string;
  createdAt: string;
  updatedAt: string;
  courseType: { id: string; typeName: string } | null;
  registrationCount: number;
  myRegistration: {
    registrationId: string;
    participationStatus: string;
  } | null;
}

// ---------------------------------------------------------------------------
// List my training registrations — GET /api/my/training (UC 4.41)
// ---------------------------------------------------------------------------

export const myTrainingListOptions = (params: {
  page?: number;
  pageSize?: number;
  participationStatus?: ParticipationStatusCode;
}) =>
  queryOptions({
    queryKey: myTrainingKeys.list(params as Record<string, unknown>),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<MyTrainingRow>>>("/api/my/training", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export const myAvailableTrainingListOptions = (params: {
  page?: number;
  pageSize?: number;
}) =>
  queryOptions({
    queryKey: myTrainingKeys.availableList(params as Record<string, unknown>),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<MyAvailableTrainingRow>>>(
        "/api/my/training/available",
        { query: { page: 1, pageSize: 20, ...params } },
      ),
  });

export const myTrainingCourseDetailOptions = (courseId: string) =>
  queryOptions({
    queryKey: myTrainingKeys.courseDetail(courseId),
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<MyTrainingCourseDetail>>(
        `/api/my/training/courses/${courseId}`,
      );
      return data;
    },
    enabled: !!courseId,
  });

// ---------------------------------------------------------------------------
// Register for a course — POST /api/training-courses/:courseId/registrations (UC 4.40)
// ---------------------------------------------------------------------------

export function useRegisterForCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: ({ courseId }: { courseId: string }) =>
      api.post<ApiResponse<{ id: string }>>(`/api/training-courses/${courseId}/registrations`, {}),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: myTrainingKeys.lists() });
      qc.invalidateQueries({ queryKey: myTrainingKeys.availableLists() });
      qc.invalidateQueries({ queryKey: trainingCourseKeys.all });
    },
  });
}

// ---------------------------------------------------------------------------
// Cancel registration — DELETE /api/training-courses/:courseId/registrations/:id
// ---------------------------------------------------------------------------

export function useCancelRegistration() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      courseId,
      registrationId,
    }: {
      courseId: string;
      registrationId: string;
    }) =>
      api.delete<ApiResponse<{ id: string }>>(
        `/api/training-courses/${courseId}/registrations/${registrationId}`,
      ),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: myTrainingKeys.lists() });
      qc.invalidateQueries({ queryKey: myTrainingKeys.availableLists() });
      qc.invalidateQueries({ queryKey: trainingCourseKeys.all });
    },
  });
}
