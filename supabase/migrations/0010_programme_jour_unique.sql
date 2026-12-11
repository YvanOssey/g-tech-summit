-- 2026-12-11: official programme v2 — the event takes place on ONE day,
-- Saturday 19 December 2026, 08:00–17:30. No formations express this edition.
-- Run once in the Supabase SQL Editor. It replaces every slot of
-- Admin → Programme with the official programme (day 1 = Saturday 19);
-- speakers (Admin → Intervenants) are not touched.
-- Same slots as DAYS in src/content/programme.ts.

begin;

delete from public.programme_slots;

insert into public.programme_slots (day, start_time, end_time, type, title, subtitle, ref, position, published) values
  (1, '08:00', '08:45', 'accueil',    'Accueil et enregistrement des participants', null, null, 1, true),
  (1, '08:45', '09:15', 'ouverture',  'Cérémonie officielle d’ouverture', null, null, 2, true),
  (1, '09:15', '09:55', 'conference', 'Conférence 1', 'Intelligence artificielle et avenir du travail', 'conference-1', 3, true),
  (1, '09:55', '10:35', 'conference', 'Conférence 2', 'Entrepreneuriat technologique en Afrique', 'conference-2', 4, true),
  (1, '10:35', '10:50', 'pause',      'Pause-café et networking', null, null, 5, true),
  (1, '10:50', '11:35', 'quiz',       'Démonstrations technologiques et échanges avec les participants', null, null, 6, true),
  (1, '11:35', '12:20', 'conference', 'Conférence 3', 'Innovation numérique en Côte d’Ivoire — bilan et perspectives', 'conference-3', 7, true),
  (1, '12:20', '13:15', 'pause',      'Pause et visite des stands', null, null, 8, true),
  (1, '13:15', '13:35', 'quiz',       'Quiz Tech et animations interactives', null, null, 9, true),
  (1, '13:35', '14:15', 'panel',      'Panel 1', 'Diversité et inclusion dans la tech', 'panel-1', 10, true),
  (1, '14:15', '15:00', 'pitch',      'Showcase Tech', 'Présentation de projets innovants, solutions numériques et startups', null, 11, true),
  (1, '15:00', '15:45', 'panel',      'Panel 2', 'Cybersécurité et données — enjeux et bonnes pratiques', 'panel-2', 12, true),
  (1, '15:45', '16:20', 'panel',      'Panel 3', 'L’avenir de l’écosystème technologique africain', 'panel-3', 13, true),
  (1, '16:20', '17:00', 'conference', 'Conférence-débat', 'Souveraineté numérique africaine — défis et opportunités', 'conference-debat', 14, true),
  (1, '17:00', '17:15', 'cloture',    'Cérémonie officielle de clôture et remerciements', null, null, 15, true),
  (1, '17:15', '17:30', 'networking', 'Cocktail de clôture et networking', null, null, 16, true);

-- FAQ: no more formations express, and one day instead of two.
update public.faq_items set published = false
  where question = 'Comment s’inscrire aux formations express ?';

commit;

-- Check: 16 slots, all on day 1.
select day, count(*) from public.programme_slots group by day;
