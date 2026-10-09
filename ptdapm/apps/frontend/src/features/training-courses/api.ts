import { type ApiResponse, api } from "@/api/client";
import type {
  CreateTrainingCourseInput,
  CreateTrainingResultInput,
  DropdownOption,
  PaginatedResponse,
  TrainingStatusCode,
  UpdateTrainingCourseInput,
} from "@hrms/shared";
import type { ParticipationStatusCode } from "@hrms/shared";
import { queryOptions, useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { TrainingCourseRow } from "./columns";

export const trainingCourseKeys = {
  all: ["training-courses"] as const,
  lists: () => [...trainingCourseKeys.all, "list"] as const,
  list: (params: Record<string, unknown>) => [...trainingCourseKeys.lists(), params] as const,
  detail: (id: string) => [...trainingCourseKeys.all, "detail", id] as const,
};

export const trainingCourseListOptions = (params: {
  page?: number;
  pageSize?: number;
  search?: string;
  status?: TrainingStatusCode;
}) =>
  queryOptions({
    queryKey: trainingCourseKeys.list(params as Record<string, unknown>),
    queryFn: () =>
      api.get<ApiResponse<PaginatedResponse<TrainingCourseRow>>>("/api/training-courses", {
        query: { page: 1, pageSize: 20, ...params },
      }),
  });

export const trainingTypeDropdownOptions = queryOptions({
  queryKey: ["training-types", "dropdown"],
  queryFn: async () => {
    const { data } = await api.get<ApiResponse<DropdownOption[]>>(
      "/api/config/training-types/dropdown",
      { query: { limit: 100 } },
    );
    return data;
  },
});

export function useCreateTrainingCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTrainingCourseInput) =>
      api.post<ApiResponse<TrainingCourseRow>>("/api/training-courses", input),
    onSuccess: () => qc.invalidateQueries({ queryKey: trainingCourseKeys.lists() }),
  });
}

export function useUpdateTrainingCourse() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ courseId, ...input }: UpdateTrainingCourseInput & { courseId: string }) =>
      api.put<ApiResponse<TrainingCourseRow>>(`/api/training-courses/${courseId}`, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: trainingCourseKeys.lists() }),
  });
}

export function useChangeTrainingCourseStatus() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({
      courseId,
      status,
    }: {
      courseId: string;
      status: TrainingStatusCode;
    }) =>
      api.patch<ApiResponse<TrainingCourseRow>>(`/api/training-courses/${courseId}/status`, {
        status,
      }),
    onSuccess: (_data, variables) => {
      qc.invalidateQueries({ queryKey: trainingCourseKeys.lists() });
      qc.invalidateQueries({
        queryKey: trainingCourseKeys.detail(variables.courseId),
      });
    },
  });
}

// ---------------------------------------------------------------------------
// Detail
// ---------------------------------------------------------------------------

export interface TrainingCourseDetail {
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
  status: TrainingStatusCode;
  createdByUserId: string;
  createdAt: string;
  updatedAt: string;
  courseType: { id: string; typeName: string } | null;
  registrationCount: number;
  registrations: Array<{
    id: string;
    employeeId: string;
    registeredAt: string;
    participationStatus: ParticipationStatusCode;
    fullName: string;
    staffCode: string;
    currentOrgUnitId: string | null;
    orgUnitName: string | null;
  }>;
}

export const trainingCourseDetailOptions = (courseId: string) =>
  queryOptions({
    queryKey: trainingCourseKeys.detail(courseId),
    queryFn: async () => {
      const { data } = await api.get<ApiResponse<TrainingCourseDetail>>(
        `/api/training-courses/${courseId}`,
      );
      return data;
    },
    enabled: !!courseId,
  });

export function useTrainingCourseDetail(courseId: string) {
  const { data, isLoading } = useQuery(trainingCourseDetailOptions(courseId));
  return { course: data, isLoading };
}

// ---------------------------------------------------------------------------
// Training Results (UC 4.36)
// ---------------------------------------------------------------------------

export function useCreateTrainingResult(courseId: string) {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: (input: CreateTrainingResultInput) =>
      api.post<ApiResponse<{ id: string }>>(`/api/training-courses/${courseId}/results`, input),
    onSuccess: () => qc.invalidateQueries({ queryKey: trainingCourseKeys.detail(courseId) }),
  });
}
