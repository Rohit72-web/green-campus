import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { EnergyData, BatteryStatus, Recommendation } from '../types';
import { format } from 'date-fns';

export interface PDFReportData {
  timestamp: string;
  totalSolarGenerated: number;
  totalWindGenerated: number;
  totalEnergyConsumed: number;
  totalGridImport: number;
  totalGridExport: number;
  averageBatteryLevel: number;
  carbonSavings: number;
  costSavings: number;
  peakSolarHour: string;
  peakWindHour: string;
  peakDemandHour: string;
  renewablePercentage: number;
  efficiency: number;
  gridIndependence: number;
}

export const generatePDFReportData = (forecastData: EnergyData[], batteryStatus: BatteryStatus): PDFReportData => {
  const totalSolarGenerated = forecastData.reduce((sum, data) => sum + data.solar, 0);
  const totalWindGenerated = forecastData.reduce((sum, data) => sum + data.wind, 0);
  const totalEnergyConsumed = forecastData.reduce((sum, data) => sum + data.demand, 0);
  const totalGridImport = forecastData.reduce((sum, data) => sum + Math.max(0, data.grid), 0);
  const totalGridExport = forecastData.reduce((sum, data) => sum + Math.max(0, -data.grid), 0);
  const averageBatteryLevel = forecastData.reduce((sum, data) => sum + data.battery, 0) / forecastData.length;

  const peakSolar = forecastData.reduce((max, data) => data.solar > max.solar ? data : max);
  const peakWind = forecastData.reduce((max, data) => data.wind > max.wind ? data : max);
  const peakDemand = forecastData.reduce((max, data) => data.demand > max.demand ? data : max);

  const totalRenewableGenerated = totalSolarGenerated + totalWindGenerated;
  const renewablePercentage = (totalRenewableGenerated / totalEnergyConsumed) * 100;
  const efficiency = ((totalRenewableGenerated - totalGridImport) / totalEnergyConsumed) * 100;
  const gridIndependence = Math.max(0, 100 - (totalGridImport / totalEnergyConsumed) * 100);

  const carbonSavings = totalRenewableGenerated * 0.82;
  const costSavings = totalRenewableGenerated * 6;

  return {
    timestamp: new Date().toISOString(),
    totalSolarGenerated: Math.round(totalSolarGenerated * 10) / 10,
    totalWindGenerated: Math.round(totalWindGenerated * 10) / 10,
    totalEnergyConsumed: Math.round(totalEnergyConsumed * 10) / 10,
    totalGridImport: Math.round(totalGridImport * 10) / 10,
    totalGridExport: Math.round(totalGridExport * 10) / 10,
    averageBatteryLevel: Math.round(averageBatteryLevel * 10) / 10,
    carbonSavings: Math.round(carbonSavings * 10) / 10,
    costSavings: Math.round(costSavings),
    peakSolarHour: format(new Date(peakSolar.timestamp), 'HH:mm'),
    peakWindHour: format(new Date(peakWind.timestamp), 'HH:mm'),
    peakDemandHour: format(new Date(peakDemand.timestamp), 'HH:mm'),
    renewablePercentage: Math.round(renewablePercentage * 10) / 10,
    efficiency: Math.round(efficiency * 10) / 10,
    gridIndependence: Math.round(gridIndependence * 10) / 10
  };
};

export const createInteractivePDFReport = async (
  forecastData: EnergyData[], 
  batteryStatus: BatteryStatus, 
  recommendations: Recommendation[]
): Promise<void> => {
  const reportData = generatePDFReportData(forecastData, batteryStatus);
  
  // Create a temporary container for the report content
  const reportContainer = document.createElement('div');
  reportContainer.style.position = 'absolute';
  reportContainer.style.left = '-9999px';
  reportContainer.style.width = '800px';
  reportContainer.style.backgroundColor = 'white';
  reportContainer.style.padding = '40px';
  reportContainer.style.fontFamily = 'Arial, sans-serif';
  
  // Generate comprehensive HTML content
  reportContainer.innerHTML = `
    <div style="text-align: center; margin-bottom: 40px;">
      <h1 style="color: #1e40af; font-size: 28px; margin-bottom: 10px;">🏫 Campus Virtual Power Plant</h1>
      <h2 style="color: #374151; font-size: 20px; margin-bottom: 5px;">Energy Performance Report</h2>
      <p style="color: #6b7280; font-size: 14px;">Generated on ${format(new Date(), 'MMMM dd, yyyy • HH:mm')}</p>
    </div>

    <!-- Executive Summary -->
    <div style="background: linear-gradient(135deg, #dbeafe 0%, #e0f2fe 100%); padding: 25px; border-radius: 12px; margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 15px;">📊 Executive Summary</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
          <p style="margin: 8px 0; color: #374151;"><strong>Renewable Energy:</strong> ${reportData.renewablePercentage}% of total consumption</p>
          <p style="margin: 8px 0; color: #374151;"><strong>Grid Independence:</strong> ${reportData.gridIndependence}% self-sufficient</p>
          <p style="margin: 8px 0; color: #374151;"><strong>System Efficiency:</strong> ${reportData.efficiency}% optimal performance</p>
        </div>
        <div>
          <p style="margin: 8px 0; color: #059669;"><strong>💰 Cost Savings:</strong> ₹${reportData.costSavings}</p>
          <p style="margin: 8px 0; color: #059669;"><strong>🌱 Carbon Avoided:</strong> ${reportData.carbonSavings} kg CO₂</p>
          <p style="margin: 8px 0; color: #059669;"><strong>🔋 Battery Health:</strong> ${reportData.averageBatteryLevel}% average</p>
        </div>
      </div>
    </div>

    <!-- Key Performance Indicators -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 20px;">⚡ Key Performance Indicators</h3>
      <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 15px;">
        <div style="background: #fef3c7; padding: 15px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #d97706;">${reportData.totalSolarGenerated}</div>
          <div style="font-size: 12px; color: #92400e;">kWh Solar Generated</div>
        </div>
        <div style="background: #dbeafe; padding: 15px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #2563eb;">${reportData.totalWindGenerated}</div>
          <div style="font-size: 12px; color: #1d4ed8;">kWh Wind Generated</div>
        </div>
        <div style="background: ${reportData.totalGridImport > reportData.totalGridExport ? '#fee2e2' : '#dcfce7'}; padding: 15px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: ${reportData.totalGridImport > reportData.totalGridExport ? '#dc2626' : '#16a34a'};">${Math.abs(reportData.totalGridImport - reportData.totalGridExport)}</div>
          <div style="font-size: 12px; color: ${reportData.totalGridImport > reportData.totalGridExport ? '#991b1b' : '#15803d'};">kWh Net ${reportData.totalGridImport > reportData.totalGridExport ? 'Import' : 'Export'}</div>
        </div>
        <div style="background: #f3e8ff; padding: 15px; border-radius: 8px; text-align: center;">
          <div style="font-size: 24px; font-weight: bold; color: #7c3aed;">${reportData.totalEnergyConsumed}</div>
          <div style="font-size: 12px; color: #5b21b6;">kWh Total Consumed</div>
        </div>
      </div>
    </div>

    <!-- Peak Performance Analysis -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 15px;">🎯 Peak Performance Analysis</h3>
      <div style="background: #f9fafb; padding: 20px; border-radius: 8px; border-left: 4px solid #10b981;">
        <div style="display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px;">
          <div>
            <p style="margin: 5px 0; color: #374151;"><strong>☀️ Peak Solar:</strong></p>
            <p style="margin: 5px 0; color: #6b7280; font-size: 14px;">${reportData.peakSolarHour} - Optimal for high-power equipment</p>
          </div>
          <div>
            <p style="margin: 5px 0; color: #374151;"><strong>💨 Peak Wind:</strong></p>
            <p style="margin: 5px 0; color: #6b7280; font-size: 14px;">${reportData.peakWindHour} - Best for continuous loads</p>
          </div>
          <div>
            <p style="margin: 5px 0; color: #374151;"><strong>⚡ Peak Demand:</strong></p>
            <p style="margin: 5px 0; color: #6b7280; font-size: 14px;">${reportData.peakDemandHour} - Critical management period</p>
          </div>
        </div>
      </div>
    </div>

    <!-- Smart Recommendations -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 15px;">🧠 AI-Powered Recommendations</h3>
      ${recommendations.slice(0, 4).map((rec, index) => `
        <div style="background: ${rec.priority === 'high' ? '#fef2f2' : rec.priority === 'medium' ? '#fffbeb' : '#f0f9ff'}; 
                    border-left: 4px solid ${rec.priority === 'high' ? '#ef4444' : rec.priority === 'medium' ? '#f59e0b' : '#3b82f6'}; 
                    padding: 15px; margin-bottom: 10px; border-radius: 0 8px 8px 0;">
          <div style="display: flex; align-items: center; gap: 10px;">
            <span style="font-size: 18px;">${rec.priority === 'high' ? '🚨' : rec.priority === 'medium' ? '⚠️' : 'ℹ️'}</span>
            <div>
              <p style="margin: 0; color: #374151; font-size: 14px; line-height: 1.4;">${rec.message}</p>
              ${rec.action ? `<p style="margin: 5px 0 0 0; color: #6b7280; font-size: 12px; font-weight: 500;">Action: ${rec.action}</p>` : ''}
            </div>
          </div>
        </div>
      `).join('')}
    </div>

    <!-- Environmental Impact -->
    <div style="background: linear-gradient(135deg, #ecfdf5 0%, #f0fdf4 100%); padding: 25px; border-radius: 12px; margin-bottom: 30px;">
      <h3 style="color: #059669; font-size: 18px; margin-bottom: 15px;">🌍 Environmental Impact</h3>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
        <div>
          <p style="margin: 8px 0; color: #374151;"><strong>Carbon Footprint Reduction:</strong></p>
          <p style="margin: 8px 0; color: #6b7280; font-size: 14px;">Equivalent to planting ${Math.round(reportData.carbonSavings / 22)} trees annually</p>
          <p style="margin: 8px 0; color: #374151;"><strong>Renewable Energy Mix:</strong></p>
          <p style="margin: 8px 0; color: #6b7280; font-size: 14px;">Solar: ${Math.round((reportData.totalSolarGenerated / (reportData.totalSolarGenerated + reportData.totalWindGenerated)) * 100)}% | Wind: ${Math.round((reportData.totalWindGenerated / (reportData.totalSolarGenerated + reportData.totalWindGenerated)) * 100)}%</p>
        </div>
        <div>
          <p style="margin: 8px 0; color: #374151;"><strong>Grid Stress Reduction:</strong></p>
          <p style="margin: 8px 0; color: #6b7280; font-size: 14px;">${reportData.totalGridExport} kWh contributed back to community</p>
          <p style="margin: 8px 0; color: #374151;"><strong>Energy Independence Score:</strong></p>
          <div style="background: #d1fae5; height: 20px; border-radius: 10px; position: relative; margin-top: 5px;">
            <div style="background: #10b981; height: 100%; width: ${reportData.gridIndependence}%; border-radius: 10px; display: flex; align-items: center; justify-content: center; color: white; font-size: 12px; font-weight: bold;">
              ${reportData.gridIndependence}%
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Future Optimization Opportunities -->
    <div style="margin-bottom: 30px;">
      <h3 style="color: #1e40af; font-size: 18px; margin-bottom: 15px;">🚀 Optimization Opportunities</h3>
      <div style="background: #f8fafc; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0;">
        <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px;">
          <div>
            <h4 style="color: #374151; font-size: 14px; margin-bottom: 10px;">💡 Immediate Actions (0-30 days)</h4>
            <ul style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0; padding-left: 20px;">
              <li>Shift ${Math.round(reportData.totalGridImport * 0.3)} kWh of flexible loads to peak renewable hours</li>
              <li>Optimize battery charging cycles during ${reportData.peakSolarHour} solar peak</li>
              <li>Implement demand response for non-critical systems</li>
            </ul>
          </div>
          <div>
            <h4 style="color: #374151; font-size: 14px; margin-bottom: 10px;">🎯 Strategic Goals (30-90 days)</h4>
            <ul style="color: #6b7280; font-size: 13px; line-height: 1.6; margin: 0; padding-left: 20px;">
              <li>Target ${Math.min(95, reportData.renewablePercentage + 15)}% renewable energy mix</li>
              <li>Reduce grid dependency by additional ${Math.round((100 - reportData.gridIndependence) * 0.4)}%</li>
              <li>Implement predictive load balancing algorithms</li>
            </ul>
          </div>
        </div>
      </div>
    </div>

    <!-- Footer -->
    <div style="text-align: center; padding-top: 20px; border-top: 1px solid #e5e7eb; color: #6b7280; font-size: 12px;">
      <p>This report was generated by the Campus Virtual Power Plant AI system</p>
      <p>For technical support or optimization consultations, contact the Energy Management Team</p>
    </div>
  `;

  document.body.appendChild(reportContainer);

  try {
    // Convert HTML to canvas
    const canvas = await html2canvas(reportContainer, {
      scale: 2,
      useCORS: true,
      allowTaint: true,
      backgroundColor: '#ffffff'
    });

    // Create PDF
    const pdf = new jsPDF('p', 'mm', 'a4');
    const imgWidth = 210;
    const pageHeight = 295;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;
    let heightLeft = imgHeight;
    let position = 0;

    // Add first page
    pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    // Add additional pages if needed
    while (heightLeft >= 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    // Save the PDF
    const fileName = `campus-vpp-report-${format(new Date(), 'yyyy-MM-dd-HHmm')}.pdf`;
    pdf.save(fileName);

  } catch (error) {
    console.error('Error generating PDF:', error);
    alert('Error generating PDF report. Please try again.');
  } finally {
    // Clean up
    document.body.removeChild(reportContainer);
  }
};