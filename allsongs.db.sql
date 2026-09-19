BEGIN TRANSACTION;
CREATE TABLE IF NOT EXISTS albums (
    "Album" VARCHAR(255) PRIMARY KEY,
    "Image" VARCHAR(255),
    "isGroup" BOOLEAN
);

CREATE TABLE IF NOT EXISTS songs (
    "id" INTEGER PRIMARY KEY,
    "Album" VARCHAR(255),
    "Track_Number" INTEGER,
    "Title" VARCHAR(255) NOT NULL,
    "Lyrics" VARCHAR(255),
    "Music" VARCHAR(255),
    "Arrangement" VARCHAR(255),
    "Duration" VARCHAR(255) NOT NULL,
    FOREIGN KEY ("Album") REFERENCES albums("Album")
);
CREATE TABLE IF NOT EXISTS "songs_images" (
	"id"	INTEGER,
	"Image"	VARCHAR(255),
	FOREIGN KEY("id") REFERENCES "songs"("id")
);
CREATE TABLE IF NOT EXISTS "songs_videos" (
	"id"	INTEGER,
	"Video"	VARCHAR(255),
	FOREIGN KEY("id") REFERENCES "songs"("id")
);

INSERT INTO "albums" VALUES ('BABYMETAL','/img/bm01.jpg',0);
INSERT INTO "albums" VALUES ('METAL RESISTANCE','/img/mr01.jpg',0);
INSERT INTO "albums" VALUES ('METAL GALAXY','/img/bm_mg.jpg',0);
INSERT INTO "albums" VALUES ('THE OTHER ONE','/img/TOO.jpg',0);
INSERT INTO "albums" VALUES ('METAL FORTH','/img/MetalForth.jpg',0);
INSERT INTO "albums" VALUES ('Collabs','/img/collabs.jpg',1);
INSERT INTO "albums" VALUES ('Covers','/img/covers.jpg',1);
INSERT INTO "songs" VALUES (0,'BABYMETAL',1,'Babymetal Death','KITSUNE OF METAL GOD','KITSUNE OF METAL GOD','Yuyoyuppe','05:46');
INSERT INTO "songs" VALUES (1,'BABYMETAL',2,'Megitsune (メギツネ)','MK-METAL,Norimetal','Norimetal','Yuyoyuppe','04:07');
INSERT INTO "songs" VALUES (2,'BABYMETAL',3,'Gimme Chocolate!! (ギミチョコ！！)','MK-METAL,Kxbxmetal','Takeshi Ueda','Ueda','03:50');
INSERT INTO "songs" VALUES (3,'BABYMETAL',4,'Iine! (いいね！)','Nakata Caos','Mish-Mosh','Daiki Kasho','04:08');
INSERT INTO "songs" VALUES (4,'BABYMETAL',5,'Akatsuki (紅月 -アカツキ-)','Nakametal,Tsubometal','Tsubometal','Kyoto','05:25');
INSERT INTO "songs" VALUES (5,'BABYMETAL',6,'Doki Doki ☆ Morning (ド・キ・ド・キ☆モーニング)','Nakametal','Norizō,Motonari Murakawa','SOH,Murakawa','03:44');
INSERT INTO "songs" VALUES (6,'BABYMETAL',7,'Onedari Daisakusen (おねだり大作戦)','Nakata Caos,RYU-METAL,Fuji-metal','Team-K','Tatsuo,Kxbxmetal','03:15');
INSERT INTO "songs" VALUES (7,'BABYMETAL',8,'Song 4 (4の歌 Yon no Uta)','Black Babymetal','Black Babymetal','Tatsuo,Kxbxmetal','04:01');
INSERT INTO "songs" VALUES (8,'BABYMETAL',9,'Uki Uki ★ Midnight (ウ・キ・ウ・キ★ミッドナイト)','RYU-METAL,Fuji-metal,Nakata Caos','Team-K','Yuyoyuppe','03:17');
INSERT INTO "songs" VALUES (9,'BABYMETAL',10,'Catch Me If You Can','Edometal','Narasaki','Narametal','03:53');
INSERT INTO "songs" VALUES (10,'BABYMETAL',11,'Rondo of Nightmare (悪夢の輪舞曲ロンド)','Yuyoyuppe','Yuyoyuppe','Yuyoyuppe','03:33');
INSERT INTO "songs" VALUES (11,'BABYMETAL',12,'Headbangeeeeerrrrr!!!!! (ヘドバンギャー！！)','Edometal,Nakametal','Narasaki','Narametal','03:59');
INSERT INTO "songs" VALUES (12,'BABYMETAL',13,'Ijime, Dame, Zettai (イジメ、ダメ、ゼッタイ)','Nakametal,Tsubometal','Kxbxmetal,Tsubometal,TAKEMETAL','Kyoto','06:04');
INSERT INTO "songs" VALUES (13,'METAL RESISTANCE',1,'Road of Resistance','KITSUNE OF METAL GOD,MK-METAL,Kxbxmetal','Mish-Mosh,Norimetal,Kyt-metal','Kyōtō (教頭)','05:18');
INSERT INTO "songs" VALUES (14,'METAL RESISTANCE',2,'Karate','Yuyoyuppe','Yuyoyuppe','YUPPEMETAL','04:23');
INSERT INTO "songs" VALUES (15,'METAL RESISTANCE',3,'Awadama Fever (あわだまフィーバー)','MK-METAL,Kxbxmetal','Takeshi Ueda','Ueda','04:13');
INSERT INTO "songs" VALUES (16,'METAL RESISTANCE',4,'Yava! (ヤバッ!)','Nakametal,MK-METAL,Kxbxmetal','Norimetal','YUPPEMETAL','03:48');
INSERT INTO "songs" VALUES (17,'METAL RESISTANCE',5,'Amore (Amore -蒼星-)','Norimetal,MK-METAL,Kxbxmetal','Norimetal','Kyōtō','04:39');
INSERT INTO "songs" VALUES (18,'METAL RESISTANCE',6,'Meta Taro (META! メタ太郎)','Kxbxmetal,RYU-METAL','RYU-METAL','Tatsuo,RYU-METAL','04:06');
INSERT INTO "songs" VALUES (19,'METAL RESISTANCE',7,'Syncopation (シンコペーション)','Norimetal,Kxbxmetal','Norimetal','MEGMETAL','04:07');
INSERT INTO "songs" VALUES (20,'METAL RESISTANCE',8,'GJ!','Nakata Caos,Yuyoyuppe','Yuyoyuppe','YUPPEMETAL','02:56');
INSERT INTO "songs" VALUES (21,'METAL RESISTANCE',9,'Sis. Anger','Tsubometal,Tmetal','Tsubometal','YUPPEMETAL','03:45');
INSERT INTO "songs" VALUES (22,'METAL RESISTANCE',10,'No Rain, No Rainbow','Yoshifu-metal,MK-METAL,Nakametal','Yoshifu-metal','Ledametal','04:50');
INSERT INTO "songs" VALUES (23,'METAL RESISTANCE',11,'Tales of The Destinies','KITSUNE OF METAL GOD,Kxbxmetal','Mish-Mosh','Tatsuo,Mish-Mosh','05:35');
INSERT INTO "songs" VALUES (24,'METAL RESISTANCE',12,'The One','KITSUNE OF METAL GOD,Kxbxmetal','Mish-Mosh','Tatsuo,Mish-Mosh','06:29');
INSERT INTO "songs" VALUES (25,'METAL GALAXY',1,'Future Metal','KITSUNE OF METAL GOD','KITSUNE OF METAL GOD','MEGMETAL','02:05');
INSERT INTO "songs" VALUES (26,'METAL GALAXY',2,'Da Da Dance (featuring Tak Matsumoto)','Kanata Okajima','Okajima,MEGMETAL','MEGMETAL','03:51');
INSERT INTO "songs" VALUES (27,'METAL GALAXY',3,'Elevator Girl','RYU-METAL','RYU-METAL','MEGMETAL','02:46');
INSERT INTO "songs" VALUES (28,'METAL GALAXY',4,'Shanti Shanti Shanti','Mukti-metal','MEGMETAL','MEGMETAL','03:10');
INSERT INTO "songs" VALUES (29,'METAL GALAXY',5,'Oh! Majinai (featuring Joakim Brodén)','RYU-METAL','RYU-METAL','tatsuoMETAL','03:14');
INSERT INTO "songs" VALUES (30,'METAL GALAXY',6,'Brand New Day (featuring Tim Henson and Scott LePage)','MK-METAL','MEGMETAL','MEGMETAL','04:11');
INSERT INTO "songs" VALUES (31,'METAL GALAXY',7,'↑↓←→BBAB','RYU-METAL','RYU-METAL','YUPPEMETAL','03:05');
INSERT INTO "songs" VALUES (32,'METAL GALAXY',8,'Night Night Burn!','Hola-metal,Norimetal','Norimetal','YUPPEMETAL,MEGMETAL','03:42');
INSERT INTO "songs" VALUES (33,'METAL GALAXY',1,'In the Name Of','KITSUNE OF METAL GOD','KITSUNE OF METAL GOD','MEGMETAL,YUPPEMETAL','04:33');
INSERT INTO "songs" VALUES (34,'METAL GALAXY',2,'Distortion (featuring Alissa White-Gluz)','Dkmetal,TAKEMETAL','TAKEMETAL','MEGMETAL','03:07');
INSERT INTO "songs" VALUES (35,'METAL GALAXY',3,'Pa Pa Ya!! (featuring F. Hero)','Siammetal','Siammetal','MEGMETAL','03:56');
INSERT INTO "songs" VALUES (36,'METAL GALAXY',4,'BxMxC','Metal Cypher','Metal Cypher,MEGMETAL','MEGMETAL','03:03');
INSERT INTO "songs" VALUES (37,'METAL GALAXY',5,'Kagerou','MK-METAL','Yuyoyuppe','YUPPEMETAL','03:33');
INSERT INTO "songs" VALUES (38,'METAL GALAXY',6,'Starlight','Metal Saints','MEGMETAL,Metal Skywalker','MEGMETAL','03:36');
INSERT INTO "songs" VALUES (39,'METAL GALAXY',7,'Shine','KITSUNE OF METAL GOD','TAKEMETAL','tatsuoMETAL','05:48');
INSERT INTO "songs" VALUES (40,'METAL GALAXY',8,'Arkadia','Norimetal','Norimetal','Kyōtōmetal','05:23');
INSERT INTO "songs" VALUES (41,'THE OTHER ONE',1,'Metal Kingdom','KITSUNE OF METAL GOD','tatsuoMETAL','tatsuoMETAL','05:51');
INSERT INTO "songs" VALUES (42,'THE OTHER ONE',2,'Divine Attack - Shingeki -','SU-METAL','MEGMETAL,Hayametal','MEGMETAL Hayametal','03:39');
INSERT INTO "songs" VALUES (43,'THE OTHER ONE',3,'Mirror Mirror','The Other Metal,RYU-METAL','RYU-METAL','MEGMETAL','03:50');
INSERT INTO "songs" VALUES (44,'THE OTHER ONE',4,'Maya','Mayametal','Kanametal,MEGMETAL','MEGMETAL','03:23');
INSERT INTO "songs" VALUES (45,'THE OTHER ONE',5,'Time Wave','MK-METAL,T-METAL','tatsuoMETAL','tatsuoMETAL','04:50');
INSERT INTO "songs" VALUES (46,'THE OTHER ONE',6,'Believing','PERI-METAL','YUPPEMETAL','YUPPEMETAL','03:47');
INSERT INTO "songs" VALUES (47,'THE OTHER ONE',7,'Metalizm','METALIAN,RYU-METAL','RYU-METAL MEGMETAL','MEGMETAL','03:34');
INSERT INTO "songs" VALUES (48,'THE OTHER ONE',8,'Monochrome','MK-METAL','YUPPEMETAL','YUPPEMETAL','03:57');
INSERT INTO "songs" VALUES (49,'THE OTHER ONE',9,'Light and Darkness','MK-METAL,TAKEMETAL','TAKEMETAL','tatsuoMETAL','04:04');
INSERT INTO "songs" VALUES (50,'THE OTHER ONE',10,'The Legend','KITSUNE OF METAL GOD','RYU-METAL MEGMETAL','MEGMETAL','04:18');
INSERT INTO "songs" VALUES (51,'METAL FORTH',1,'from me to u (feat. Poppy)','MK-METAL, Jordan Fish, Moriah Rose Pereira','MK-METAL, Jordan Fish, Moriah Rose Pereira','KOBAMETAL, Jordan Fish','03:24');
INSERT INTO "songs" VALUES (52,'METAL FORTH',2,'RATATATA','Kevin Ratajczak, Nico Sallach, Pascal Schillo, Daniel Haniß & MK-METAL','NORiMETAL, Kevin Ratajczak, Nico Sallach, Pascal Schillo, Daniel Haniß','NORiMETAL, Kevin Ratajczak, Nico Sallach, Pascal Schillo, Daniel Haniß','03:37');
INSERT INTO "songs" VALUES (53,'METAL FORTH',3,'Song 3',NULL,'333-METAL, TAKEMETAL, tatsuoMETAL, SHIKOLAI, Aleksandr Igorevich, Jack Simmons, Nikita Korzhov',NULL,'03:34');
INSERT INTO "songs" VALUES (54,'METAL FORTH',4,'Kon! Kon! (feat. Bloodywood)',NULL,'MK-METAL,RYU-METAL,Karan Katiyar,Jayant Bhadula,Raoul Kerr',NULL,'03:55');
INSERT INTO "songs" VALUES (55,'METAL FORTH',5,'KxAxWxAxIxI',NULL,'METAL CYPHER,DAIDAI','DAIDAI','02:35');
INSERT INTO "songs" VALUES (56,'METAL FORTH',6,'Sunset Kiss (feat. Polyphia)',NULL,'MK-METAL,MEGMETAL','MEGMETAL','03:33');
INSERT INTO "songs" VALUES (57,'METAL FORTH',7,'My Queen (feat. Spiritbox)',NULL,'TAKEMETAL,Q-METAL,Drew Fulk,Zakk Cervini,Mike Stringer,Courtney LaPlante',NULL,'03:20');
INSERT INTO "songs" VALUES (58,'METAL FORTH',8,'Algorism',NULL,'ALGO-METAL,NORiMETAL','MEGMETAL','03:37');
INSERT INTO "songs" VALUES (59,'METAL FORTH',9,'METALI!! (feat. Tom Morello)',NULL,'METAL-NIKI,RYU-METAL,NORiMETAL','MEGMETAL','03:28');
INSERT INTO "songs" VALUES (60,'METAL FORTH',10,'White Flame ー白炎ー','SU-METAL','T-METAL,KISTUNE OF METAL GOD,Mish-Mosh','tatsuoMETAL,kyotoMETAL','04:25');
INSERT INTO "songs_images" VALUES (0,'/img/bm01.jpg');
INSERT INTO "songs_images" VALUES (1,'/img/akatsuki.jpg');
INSERT INTO "songs_images" VALUES (2,'/img/bm01.jpg');
INSERT INTO "songs_images" VALUES (3,'/img/bm01.jpg');
INSERT INTO "songs_images" VALUES (4,'/img/akatsuki.jpg');
INSERT INTO "songs_images" VALUES (5,'/img/ddm.jpg');
INSERT INTO "songs_images" VALUES (11,'/img/hedoban.jpg');
INSERT INTO "songs_images" VALUES (12,'/img/idz.jpg');
INSERT INTO "songs_images" VALUES (34,'/img/distortion2.jpg');
INSERT INTO "songs_videos" VALUES (0,'https://www.youtube.com/watch?v=DHA_HuGA-Mc');
INSERT INTO "songs_videos" VALUES (1,'https://www.youtube.com/watch?v=cK3NMZAUKGw');
INSERT INTO "songs_videos" VALUES (2,'https://www.youtube.com/watch?v=WIKqgE4BwAY');
INSERT INTO "songs_videos" VALUES (3,'https://www.youtube.com/watch?v=qVdBBOpSoN4');
INSERT INTO "songs_videos" VALUES (5,'https://www.youtube.com/watch?v=cirhQ8iLdbw');
INSERT INTO "songs_videos" VALUES (11,'https://www.youtube.com/watch?v=R09cXutHYCM');
INSERT INTO "songs_videos" VALUES (12,'https://www.youtube.com/watch?v=nDqaTXqCN-Q');
INSERT INTO "songs_videos" VALUES (13,'https://www.youtube.com/watch?v=zTEYUFgLveY');
INSERT INTO "songs_videos" VALUES (14,'https://www.youtube.com/watch?v=GvD3CHA48pA');
INSERT INTO "songs_videos" VALUES (16,'https://www.youtube.com/watch?v=88bpKtSQGRE');
INSERT INTO "songs_videos" VALUES (19,'https://www.youtube.com/watch?v=4hSiQHPbsbE');
INSERT INTO "songs_videos" VALUES (22,'https://www.youtube.com/watch?v=pDgqo6fcliY');
INSERT INTO "songs_videos" VALUES (24,'https://www.youtube.com/watch?v=TZRvO0S-TLU');
INSERT INTO "songs_videos" VALUES (26,'https://www.youtube.com/watch?v=qMKlj_1zbYc');
INSERT INTO "songs_videos" VALUES (27,'https://www.youtube.com/watch?v=Q48bwxyqVpQ');
INSERT INTO "songs_videos" VALUES (28,'https://www.youtube.com/watch?v=gQnG_T7kbtY');
INSERT INTO "songs_videos" VALUES (30,'https://www.youtube.com/watch?v=G9li0LFVaGU');
INSERT INTO "songs_videos" VALUES (34,'https://www.youtube.com/watch?v=1ce456Nnkt8');
INSERT INTO "songs_videos" VALUES (35,'https://www.youtube.com/watch?v=oO7Y8NsnkRg');
INSERT INTO "songs_videos" VALUES (36,'https://www.youtube.com/watch?v=ng8mh6JUIqY');
INSERT INTO "songs_videos" VALUES (38,'https://www.youtube.com/watch?v=hPVx7IazcEw');
INSERT INTO "songs_videos" VALUES (41,'https://www.youtube.com/watch?v=ALznpaBWUTo');
INSERT INTO "songs_videos" VALUES (42,'https://www.youtube.com/watch?v=INRPP78SvXs');
INSERT INTO "songs_videos" VALUES (43,'https://www.youtube.com/watch?v=7uOoH2PTYl0');
INSERT INTO "songs_videos" VALUES (44,'https://www.youtube.com/watch?v=DE8lACLWMtI');
INSERT INTO "songs_videos" VALUES (47,'https://www.youtube.com/watch?v=Gz9_j1SpX5E');
INSERT INTO "songs_videos" VALUES (48,'https://www.youtube.com/watch?v=FpPBPQUdFx8');
INSERT INTO "songs_videos" VALUES (49,'https://www.youtube.com/watch?v=VavzD_bTov4');
INSERT INTO "songs_videos" VALUES (51,'https://www.youtube.com/watch?v=qayP_YUrf9I');
INSERT INTO "songs_videos" VALUES (52,'https://www.youtube.com/watch?v=EDnIEWyVIlE');
INSERT INTO "songs_videos" VALUES (53,'https://www.youtube.com/watch?v=KEMVgy51kPE');
INSERT INTO "songs_videos" VALUES (54,'https://www.youtube.com/watch?v=UxRldWoKlnQ');
INSERT INTO "songs_videos" VALUES (56,'https://www.youtube.com/watch?v=GCMbwc0ZNfE');
INSERT INTO "songs_videos" VALUES (57,'https://www.youtube.com/watch?v=6MWlBf2lhno');
INSERT INTO "songs_videos" VALUES (59,'https://www.youtube.com/watch?v=hkij4LvACZ0');
COMMIT;
