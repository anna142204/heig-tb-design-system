<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Tooltip',
    template: 'ds/_primitives/Tooltip/Tooltip.html.twig',
)]
final class Tooltip
{
    public ?string $text = null;
    public string $pos = 'top'; // top|bottom
    public string $align = 'center'; // center|end
    public bool $arrow = false;
}
