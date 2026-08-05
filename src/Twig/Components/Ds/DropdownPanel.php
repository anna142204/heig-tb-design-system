<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:DropdownPanel',
    template: 'ds/_primitives/DropdownPanel/DropdownPanel.html.twig',
)]
final class DropdownPanel
{
    public string $width = 'tw:w-56';
    public string $align = 'tw:left-0 tw:mt-1';
    public string $z = 'tw:z-50';
    public ?string $header = null;
}
