import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { WorkersModule } from './modules/workers/workers.module';
import { EmployersModule } from './modules/employers/employers.module';
import { JobsModule } from './modules/jobs/jobs.module';
import { JobListingsModule } from './modules/job-listings/job-listings.module';
import { ApplicationsModule } from './modules/applications/applications.module';
import { AssignmentsModule } from './modules/assignments/assignments.module';
import { CheckInModule } from './modules/check-in/check-in.module';
import { SquadsModule } from './modules/squads/squads.module';
import { CommissionModule } from './modules/commission/commission.module';
import { PayoutsModule } from './modules/payouts/payouts.module';
import { InvoicesModule } from './modules/invoices/invoices.module';
import { CreditsModule } from './modules/credits/credits.module';
import { RatingsModule } from './modules/ratings/ratings.module';
import { BadgesModule } from './modules/badges/badges.module';
import { MatchingModule } from './modules/matching/matching.module';
import { NotificationsModule } from './modules/notifications/notifications.module';
import { ReportsModule } from './modules/reports/reports.module';

@Module({
  imports: [
    // Config — env variables global
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: '.env',
    }),

    // Feature modules
    AuthModule,
    UsersModule,
    WorkersModule,
    EmployersModule,
    JobsModule,
    JobListingsModule,
    ApplicationsModule,
    AssignmentsModule,
    CheckInModule,
    SquadsModule,
    CommissionModule,
    PayoutsModule,
    InvoicesModule,
    CreditsModule,
    RatingsModule,
    BadgesModule,
    MatchingModule,
    NotificationsModule,
    ReportsModule,
  ],
})
export class AppModule {}
