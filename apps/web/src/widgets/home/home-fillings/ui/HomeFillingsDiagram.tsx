import type {TProductLayer} from "@/entities/product/types"
import {HOME_FILLINGS_DIAGRAM_NOTE} from "@/widgets/home/home-fillings/constants"

export type HomeFillingsDiagramProps = {
	layers: TProductLayer[]
}

/**
 * The layers of a filling drawn as bands, top to bottom, where there is no confirmed photo of its cut. A vanilla
 * light panel inside the chocolate band; the note says it is a diagram, so nobody takes it for the cake.
 */
export const HomeFillingsDiagram = ({layers}: HomeFillingsDiagramProps) => (
	<figure className="light flex aspect-4/5 flex-col justify-center gap-5 rounded-inner bg-vanilla-subtle p-7">
		<ul className="flex flex-col">
			{layers.map((layer, index) => (
				<li
					key={index}
					className="flex items-center gap-4">
					<span
						aria-hidden="true"
						className={`w-28 shrink-0 ${layer.className}`}
					/>
					<span className="text-sm font-medium text-foreground">{layer.name}</span>
				</li>
			))}
		</ul>
		<figcaption className="text-xs font-medium text-vanilla-subtle-foreground">
			{HOME_FILLINGS_DIAGRAM_NOTE}
		</figcaption>
	</figure>
)
