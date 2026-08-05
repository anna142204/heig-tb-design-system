<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Textarea',
    template: 'ds/Textarea/Textarea.html.twig',
)]
final class Textarea
{
    public string $size = 'medium';
    public string $state = 'primary';
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public string $placeholder = '';
    public int $rows = 4;
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null;
    public string|bool $required = false;
    public string|bool $disabled = false;
}
