import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';  // for path handling
import { UsineModule } from './usine/usine.module';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Usine } from './usine/usine.entity';

@Module({
  imports: [
    // Serve static files from the `public` directory under `src`
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'src', 'public'),  // Path to the static files (HTML, JS, etc.)
      serveRoot: '/static',  // Optional: This can change the URL path where static files are served (default: `/`)
    }),

    TypeOrmModule.forRoot({
      type: 'mongodb',
      host: 'localhost',
      port: 27017,
      database: 'AppointmentTest',
      entities: [Usine],
      synchronize: true,
    }),

    TypeOrmModule.forFeature([Usine]),
    UsineModule,  // Your existing Usine module
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
