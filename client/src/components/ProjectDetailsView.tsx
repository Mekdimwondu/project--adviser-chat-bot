import React from "react"

export default function ProjectDetailsView({ project }: { project: any }) {
  return (
    <div className="space-y-3 text-sm">
      <h2 className="text-lg font-bold text-blue-600">{project.projectName}</h2>
      <p className="italic text-gray-600">{project.projectGoal}</p>

      <div>
        <h3 className="font-semibold text-blue-500">📅 Major Info</h3>
        <ul className="list-disc ml-5">
          <li><strong>Timeline:</strong> {project.majorInformation?.timelineEstimate}</li>
          <li><strong>Success Metrics:</strong> {project.majorInformation?.successMetrics}</li>
          <li><strong>Target Audience:</strong> {project.majorInformation?.targetAudience}</li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-blue-500">💰 Budget</h3>
        <ul className="list-disc ml-5">
          <li><strong>Total:</strong> ${project.budget?.totalEstimateUSD}</li>
          <li><strong>Labor:</strong> ${project.budget?.laborCostUSD}</li>
          <li><strong>Tools & Software:</strong> ${project.budget?.toolingAndSoftwareUSD}</li>
          <li><strong>Contingency:</strong> ${project.budget?.contingencyBudgetUSD}</li>
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-blue-500">👥 Resources</h3>
        <p className="font-medium mt-1">Personnel:</p>
        <ul className="list-disc ml-5 text-gray-700">
          {project.resourcesNeeded?.personnel?.map((p: string) => <li key={p}>{p}</li>)}
        </ul>
        <p className="font-medium mt-2">Tools:</p>
        <ul className="list-disc ml-5 text-gray-700">
          {project.resourcesNeeded?.toolsAndSoftware?.map((t: string) => <li key={t}>{t}</li>)}
        </ul>
      </div>

      <div>
        <h3 className="font-semibold text-blue-500">📈 Project Stages</h3>
        {project.stages?.map((stage: any) => (
          <div key={stage.stageName} className="mt-2 border-l-2 border-blue-400 pl-3">
            <h4 className="font-semibold text-gray-800">{stage.stageName}</h4>
            <p className="text-gray-600 text-sm mb-1">{stage.stageDescription}</p>
            <ul className="list-decimal ml-5 space-y-1">
              {stage.tasks?.map((task: any) => (
                <li key={task.taskId}>
                  <span className="font-medium">{task.taskName}</span>
                  <div className="text-gray-600 text-xs ml-1">
                    ⏱ {task.estimatedEffortHours}h • 👤 {task.assignedResource} • 🔗 depends on {task.dependency}
                  </div>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  )
}
