import { authService } from "./auth.service";
import { personService } from "./person.service";
import { locationsService } from "./location.service";
import { classesService } from "./classes.service";
import { sessionsService } from "./session.service";
import { attendanceService } from "./attendance.service";
import { imagesService } from "./images.service";
import { rolesService } from "./roles.service";
import { notificationsService } from "./notifications.service";
import { reportsService } from "./reports.service";

export const services = {
  auth: authService,
  persons: personService,
  locations: locationsService,
  classes: classesService,
  sessions: sessionsService,
  attendance: attendanceService,
  images: imagesService,
  roles: rolesService,
  notifications: notificationsService,
  reports: reportsService,
};