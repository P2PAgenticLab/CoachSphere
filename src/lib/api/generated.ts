/* Generated from the FastAPI OpenAPI document. Do not edit by hand. */

export type ApiOperation = {
  readonly operationId: string;
  readonly method: string;
  readonly path: string;
};

export const operations = [
  { operationId: "healthz_healthz_get", method: "GET", path: "/healthz" },
  { operationId: "metrics_metrics_get", method: "GET", path: "/metrics" },
  { operationId: "assign_mentor_v1_admin_assignments_post", method: "POST", path: "/v1/admin/assignments" },
  { operationId: "list_content_v1_admin_content_get", method: "GET", path: "/v1/admin/content" },
  { operationId: "import_content_v1_admin_content_import_post", method: "POST", path: "/v1/admin/content/import" },
  { operationId: "preview_content_v1_admin_content_preview_post", method: "POST", path: "/v1/admin/content/preview" },
  { operationId: "admin_funnel_v1_admin_funnel_get", method: "GET", path: "/v1/admin/funnel" },
  { operationId: "admin_funnel_csv_v1_admin_funnel_csv_get", method: "GET", path: "/v1/admin/funnel.csv" },
  { operationId: "bulk_invites_v1_admin_invites_csv_post", method: "POST", path: "/v1/admin/invites.csv" },
  { operationId: "admin_learners_v1_admin_learners_get", method: "GET", path: "/v1/admin/learners" },
  { operationId: "admin_learners_csv_v1_admin_learners_csv_get", method: "GET", path: "/v1/admin/learners.csv" },
  { operationId: "grant_mentor_v1_admin_mentors_post", method: "POST", path: "/v1/admin/mentors" },
  { operationId: "admin_usage_v1_admin_usage_get", method: "GET", path: "/v1/admin/usage" },
  { operationId: "linkedin_start_v1_auth_linkedin_get", method: "GET", path: "/v1/auth/linkedin" },
  { operationId: "linkedin_callback_v1_auth_linkedin_callback_post", method: "POST", path: "/v1/auth/linkedin/callback" },
  { operationId: "login_v1_auth_login_post", method: "POST", path: "/v1/auth/login" },
  { operationId: "logout_v1_auth_logout_post", method: "POST", path: "/v1/auth/logout" },
  { operationId: "signup_v1_auth_signup_post", method: "POST", path: "/v1/auth/signup" },
  { operationId: "capstone_briefs_v1_capstones_get", method: "GET", path: "/v1/capstones" },
  { operationId: "verify_certificate_v1_certificates__certificate_id__get", method: "GET", path: "/v1/certificates/{certificate_id}" },
  { operationId: "download_certificate_v1_certificates__certificate_id__pdf_get", method: "GET", path: "/v1/certificates/{certificate_id}/pdf" },
  { operationId: "coach_chat_v1_coach_chat_post", method: "POST", path: "/v1/coach/chat" },
  { operationId: "coach_plan_v1_coach_plan_post", method: "POST", path: "/v1/coach/plan" },
  { operationId: "coach_quiz_v1_coach_quiz_post", method: "POST", path: "/v1/coach/quiz" },
  { operationId: "coach_usage_v1_coach_usage_get", method: "GET", path: "/v1/coach/usage" },
  { operationId: "gap_analysis_v1_gaps_post", method: "POST", path: "/v1/gaps" },
  { operationId: "gap_roles_v1_gaps_roles_get", method: "GET", path: "/v1/gaps/roles" },
  { operationId: "get_interview_v1_interview__role__get", method: "GET", path: "/v1/interview/{role}" },
  { operationId: "post_interview_v1_interview__role__post", method: "POST", path: "/v1/interview/{role}" },
  { operationId: "delete_account_v1_me_delete", method: "DELETE", path: "/v1/me" },
  { operationId: "me_v1_me_get", method: "GET", path: "/v1/me" },
  { operationId: "submit_capstone_v1_me_capstones_post", method: "POST", path: "/v1/me/capstones" },
  { operationId: "issue_certificate_v1_me_certificates_post", method: "POST", path: "/v1/me/certificates" },
  { operationId: "my_dashboard_v1_me_dashboard_get", method: "GET", path: "/v1/me/dashboard" },
  { operationId: "export_account_v1_me_export_get", method: "GET", path: "/v1/me/export" },
  { operationId: "save_intake_v1_me_intake_put", method: "PUT", path: "/v1/me/intake" },
  { operationId: "save_lab_v1_me_labs_post", method: "POST", path: "/v1/me/labs" },
  { operationId: "cohort_leaderboard_v1_me_leaderboard_get", method: "GET", path: "/v1/me/leaderboard" },
  { operationId: "set_leaderboard_v1_me_leaderboard_put", method: "PUT", path: "/v1/me/leaderboard" },
  { operationId: "list_notifications_v1_me_notifications_get", method: "GET", path: "/v1/me/notifications" },
  { operationId: "mark_read_v1_me_notifications__notification_id__read_post", method: "POST", path: "/v1/me/notifications/{notification_id}/read" },
  { operationId: "save_plan_v1_me_plan_post", method: "POST", path: "/v1/me/plan" },
  { operationId: "plan_calendar_v1_me_plan_ics_get", method: "GET", path: "/v1/me/plan.ics" },
  { operationId: "my_profile_v1_me_profile_get", method: "GET", path: "/v1/me/profile" },
  { operationId: "save_quiz_v1_me_quizzes_post", method: "POST", path: "/v1/me/quizzes" },
  { operationId: "daily_reminder_v1_me_reminder_post", method: "POST", path: "/v1/me/reminder" },
  { operationId: "due_reviews_v1_me_reviews_get", method: "GET", path: "/v1/me/reviews" },
  { operationId: "add_reviews_v1_me_reviews_post", method: "POST", path: "/v1/me/reviews" },
  { operationId: "grade_review_v1_me_reviews__card_id__post", method: "POST", path: "/v1/me/reviews/{card_id}" },
  { operationId: "save_study_v1_me_study_post", method: "POST", path: "/v1/me/study" },
  { operationId: "comment_v1_mentor_comments_post", method: "POST", path: "/v1/mentor/comments" },
  { operationId: "mentor_learners_v1_mentor_learners_get", method: "GET", path: "/v1/mentor/learners" },
  { operationId: "create_org_v1_orgs_post", method: "POST", path: "/v1/orgs" },
  { operationId: "create_cohort_v1_orgs__org_id__cohorts_post", method: "POST", path: "/v1/orgs/{org_id}/cohorts" },
  { operationId: "create_invite_v1_orgs__org_id__invites_post", method: "POST", path: "/v1/orgs/{org_id}/invites" },
  { operationId: "org_seats_v1_orgs__org_id__seats_get", method: "GET", path: "/v1/orgs/{org_id}/seats" },
] as const satisfies readonly ApiOperation[];

export type OperationId = (typeof operations)[number]["operationId"];

export function findOperation(operationId: OperationId): ApiOperation {
  const found = operations.find((item) => item.operationId === operationId);
  if (!found) throw new Error(`Unknown operation ${operationId}`);
  return found;
}

export async function callOperation(
  baseUrl: string,
  operationId: OperationId,
  init: RequestInit = {},
): Promise<Response> {
  const operation = findOperation(operationId);
  return fetch(`${baseUrl}${operation.path}`, { ...init, method: operation.method });
}
