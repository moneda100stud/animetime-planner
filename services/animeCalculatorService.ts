import { CalculationResult } from '../types';

export namespace AnimeCalculatorService {
  export function calculateTime(episodes: number, duration: number): CalculationResult | null {
    if (episodes <= 0 || duration <= 0) {
      return null;
    }

    const totalMinutos = episodes * duration;
    const horas = Math.floor(totalMinutos / 60);
    const minutos = totalMinutos % 60;
    const dias = Math.floor(horas / 24);
    const horasRestantes = horas % 24;

    const startTime = new Date();
    const endTime = new Date(startTime.getTime() + totalMinutos * 60000);

    const startTimeStr = startTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const endTimeStr = endTime.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    const startDateStr = startTime.toLocaleDateString('es-ES');
    const endDateStr = endTime.toLocaleDateString('es-ES');

    return {
      episodes,
      durationPerEpisode: duration,
      totalMinutes: totalMinutos,
      days: dias,
      hours: horasRestantes,
      minutes: minutos,
      startTime: startTimeStr,
      endTime: endTimeStr,
      startDate: startDateStr,
      endDate: endDateStr,
      savedAt: new Date().toLocaleDateString('es-ES'),
    };
  }

  export function getComparativaPage(page: number, itemsPerPage: number = 10): string[] {
    const results: string[] = [];
    let start = (page - 1) * itemsPerPage + 1;
    let end = page * itemsPerPage;
    const maxChapters = 1000; // Limit for comparison

    if (end > maxChapters) {
      end = maxChapters;
    }
    if (start > maxChapters) {
      return [];
    }

    for (let i = start; i <= end; i++) {
      const totalMinutos = i * 24; // Assuming 24 minutes per episode for comparison
      const horas = Math.floor(totalMinutos / 60);
      const minutos = totalMinutos % 60;
      const dias = Math.floor(horas / 24);
      const horasRestantes = horas % 24;
      results.push(`${i} capítulos: ${dias} días, ${horasRestantes} horas y ${minutos} minutos`);
    }
    return results;
  }
}