<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:IconButton',
    template: 'ds/IconButton/IconButton.html.twig',
)]
final class IconButton
{
    public ?string $icon = null;
    public ?string $label = null;
    public string $size = 'medium'; // xs|small|medium|large
    public string $variant = 'muted'; // ghost|muted|tertiary
    public ?string $href = null;
}
