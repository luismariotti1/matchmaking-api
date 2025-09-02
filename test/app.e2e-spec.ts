import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { AppModule } from './../src/app.module';

describe('Matchmaking (e2e)', () => {
  let app: INestApplication;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('should wait for first player and create a room when the second joins', async () => {
    // First player enters matchmaking
    const res1 = await request(app.getHttpServer())
      .post('/match')
      .send({ playerId: 'alice' })
      .expect(201);

    expect(res1.body.status).toBe('waiting');

    // Second player enters matchmaking → triggers room creation
    const res2 = await request(app.getHttpServer())
      .post('/match')
      .send({ playerId: 'bob' })
      .expect(201);

    expect(res2.body.status).toBe('room-created');
    expect(res2.body.room).toHaveProperty('roomId');
    expect(res2.body.room).toHaveProperty('publicUrl');
    expect(res2.body.room.players).toEqual(['alice', 'bob']);

    console.log('✅ Room created:', res2.body.room);
  });

  afterAll(async () => {
    await app.close();
  });
});
