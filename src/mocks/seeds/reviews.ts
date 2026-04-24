import type { Review } from '@/types';

export const reviews: Review[] = [
  // ─── clinic-001 (5 reviews) ───
  { id: 'rev-001', appointmentId: 'apt-r01', consumerId: 'user-r01', clinicId: 'clinic-001', rating: 5, content: '王醫師注射玻尿酸的技術非常好，效果自然不僵硬，術後沒有明顯瘀青，非常推薦！', tags: ['專業度', '服務態度'], createdAt: '2026-03-15', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-002', appointmentId: 'apt-r02', consumerId: 'user-r02', clinicId: 'clinic-001', rating: 4, content: '皮秒雷射效果還不錯，斑點淡了很多。不過等候時間有點長，希望排程可以更準時。', tags: ['專業度', '環境'], createdAt: '2026-03-20', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-003', appointmentId: 'apt-r03', consumerId: 'user-r03', clinicId: 'clinic-001', rating: 5, content: '環境很舒適，諮詢師很有耐心地解釋療程差異，沒有推銷感，讓人很安心。', tags: ['服務態度', '環境', '價格透明度'], createdAt: '2026-03-25', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-004', appointmentId: 'apt-r04', consumerId: 'user-r04', clinicId: 'clinic-001', rating: 4, content: '音波拉提效果要等1-2個月才明顯，但過程不太痛，醫師手法很穩。', tags: ['專業度'], createdAt: '2026-04-01', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-005', appointmentId: 'apt-r05', consumerId: 'user-r05', clinicId: 'clinic-001', rating: 5, content: '第一次做醫美選這間真的選對了，從諮詢到術後都有人關心，給滿分！', tags: ['服務態度', '專業度'], createdAt: '2026-04-05', status: 'PUBLISHED', platformVerified: true },

  // ─── clinic-002 (5 reviews) ───
  { id: 'rev-006', appointmentId: 'apt-r06', consumerId: 'user-r06', clinicId: 'clinic-002', rating: 4, content: '玻尿酸豐唇效果很自然，張醫師的審美很好，推薦想微調嘴唇的人。', tags: ['專業度'], createdAt: '2026-03-18', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-007', appointmentId: 'apt-r07', consumerId: 'user-r07', clinicId: 'clinic-002', rating: 4, content: '飛梭雷射痘疤改善了七成左右，需要多次療程，價格合理。', tags: ['價格透明度', '專業度'], createdAt: '2026-03-22', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-008', appointmentId: 'apt-r08', consumerId: 'user-r08', clinicId: 'clinic-002', rating: 5, content: '環境很高級，服務一流，是我去過最舒服的醫美診所。', tags: ['環境', '服務態度'], createdAt: '2026-03-28', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-009', appointmentId: 'apt-r09', consumerId: 'user-r09', clinicId: 'clinic-002', rating: 3, content: '等候時間偏長，約診時間和實際看診差了快40分鐘。療程本身沒問題。', tags: ['環境'], createdAt: '2026-04-02', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-010', appointmentId: 'apt-r10', consumerId: 'user-r10', clinicId: 'clinic-002', rating: 5, content: '陳醫師很細心，術前解釋得很清楚，術後也有追蹤關心，非常專業！', tags: ['專業度', '服務態度'], createdAt: '2026-04-06', status: 'PUBLISHED', platformVerified: true },

  // ─── clinic-003 (5 reviews) ───
  { id: 'rev-011', appointmentId: 'apt-r11', consumerId: 'user-r11', clinicId: 'clinic-003', rating: 5, content: '皮秒雷射除斑效果非常好，李醫師技術一流，兩次療程就看到明顯改善。', tags: ['專業度'], createdAt: '2026-03-16', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-012', appointmentId: 'apt-r12', consumerId: 'user-r12', clinicId: 'clinic-003', rating: 5, content: '診所環境很乾淨明亮，設備看起來都很新，讓人很放心。', tags: ['環境'], createdAt: '2026-03-21', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-013', appointmentId: 'apt-r13', consumerId: 'user-r13', clinicId: 'clinic-003', rating: 5, content: '染料雷射改善了我多年的酒糟問題，真的超感動！價格也很合理。', tags: ['專業度', '價格透明度'], createdAt: '2026-03-26', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-014', appointmentId: 'apt-r14', consumerId: 'user-r14', clinicId: 'clinic-003', rating: 4, content: '肉毒桿菌瘦小臉效果不錯，但效果只維持了4個月左右，需要定期補打。', tags: ['專業度'], createdAt: '2026-04-03', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-015', appointmentId: 'apt-r15', consumerId: 'user-r15', clinicId: 'clinic-003', rating: 5, content: '黃醫師人很好，會很仔細地幫你分析適合的療程，不會亂推銷。', tags: ['服務態度', '專業度'], createdAt: '2026-04-08', status: 'PUBLISHED', platformVerified: true },

  // ─── clinic-004 (5 reviews) ───
  { id: 'rev-016', appointmentId: 'apt-r16', consumerId: 'user-r16', clinicId: 'clinic-004', rating: 5, content: '劉醫師的飛梭雷射技術超好，痘疤明顯改善，終於不用靠粉底遮了！', tags: ['專業度'], createdAt: '2026-03-19', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-017', appointmentId: 'apt-r17', consumerId: 'user-r17', clinicId: 'clinic-004', rating: 4, content: '除痣很快，幾分鐘就好了，價格也公道。不過預約有點難排。', tags: ['價格透明度'], createdAt: '2026-03-24', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-018', appointmentId: 'apt-r18', consumerId: 'user-r18', clinicId: 'clinic-004', rating: 5, content: '蔡院長的玻尿酸填充技術好到不行，淚溝完全自然，看不出來有做。', tags: ['專業度', '服務態度'], createdAt: '2026-03-29', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-019', appointmentId: 'apt-r19', consumerId: 'user-r19', clinicId: 'clinic-004', rating: 4, content: '從板橋就有這樣專業的皮膚科很方便，不用特地跑台北了。', tags: ['環境'], createdAt: '2026-04-04', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-020', appointmentId: 'apt-r20', consumerId: 'user-r20', clinicId: 'clinic-004', rating: 5, content: '電波拉皮做完臉部線條確實有提升，效果很自然，推薦給怕痛的人。', tags: ['專業度'], createdAt: '2026-04-09', status: 'PUBLISHED', platformVerified: true },

  // ─── clinic-005 (5 reviews) ───
  { id: 'rev-021', appointmentId: 'apt-r21', consumerId: 'user-r21', clinicId: 'clinic-005', rating: 5, content: '吳院長的隆鼻手術真的太厲害了，鼻型超自然，恢復期也比預期短。', tags: ['專業度'], createdAt: '2026-03-17', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-022', appointmentId: 'apt-r22', consumerId: 'user-r22', clinicId: 'clinic-005', rating: 5, content: '雙眼皮手術效果超好，朋友都說變得更有精神了。手術經驗十分專業。', tags: ['專業度', '服務態度'], createdAt: '2026-03-23', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-023', appointmentId: 'apt-r23', consumerId: 'user-r23', clinicId: 'clinic-005', rating: 4, content: '術前諮詢很詳細，會用電腦模擬成品，但手術費用偏高。', tags: ['專業度', '價格透明度'], createdAt: '2026-03-27', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-024', appointmentId: 'apt-r24', consumerId: 'user-r24', clinicId: 'clinic-005', rating: 5, content: '許醫師的眼袋手術做得很好，術後恢復快，效果非常自然。', tags: ['專業度'], createdAt: '2026-04-02', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-025', appointmentId: 'apt-r25', consumerId: 'user-r25', clinicId: 'clinic-005', rating: 4, content: '整體服務很好，唯一小缺點是停車不太方便，建議搭捷運。', tags: ['環境'], createdAt: '2026-04-07', status: 'PUBLISHED', platformVerified: true },

  // ─── clinic-006 (5 reviews) ───
  { id: 'rev-026', appointmentId: 'apt-r26', consumerId: 'user-r26', clinicId: 'clinic-006', rating: 4, content: '鄭院長的玻尿酸技術不錯，效果自然。在高雄能有這樣的水準很不容易。', tags: ['專業度'], createdAt: '2026-03-20', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-027', appointmentId: 'apt-r27', consumerId: 'user-r27', clinicId: 'clinic-006', rating: 5, content: '第一次做皮秒雷射就選這間，術前衛教做得很完整，術後也有追蹤。', tags: ['服務態度', '專業度'], createdAt: '2026-03-25', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-028', appointmentId: 'apt-r28', consumerId: 'user-r28', clinicId: 'clinic-006', rating: 4, content: '肉毒桿菌注射效果OK，但希望價格可以再透明一點。', tags: ['價格透明度'], createdAt: '2026-03-30', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-029', appointmentId: 'apt-r29', consumerId: 'user-r29', clinicId: 'clinic-006', rating: 5, content: '周醫師的電波拉皮做得很舒服，效果也很好，皮膚明顯緊實了。', tags: ['專業度'], createdAt: '2026-04-05', status: 'PUBLISHED', platformVerified: true },
  { id: 'rev-030', appointmentId: 'apt-r30', consumerId: 'user-r30', clinicId: 'clinic-006', rating: 4, content: '環境舒適乾淨，服務態度親切。交通上如果有接駁會更好。', tags: ['環境', '服務態度'], createdAt: '2026-04-10', status: 'PUBLISHED', platformVerified: true },
];
