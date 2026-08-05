<?php

declare(strict_types=1);

namespace App\Twig\Components\Ds;

use Symfony\UX\TwigComponent\Attribute\AsTwigComponent;

#[AsTwigComponent(
    name: 'Ds:Select',
    template: 'ds/Select/Select.html.twig',
)]
final class Select
{
    public string $size = 'medium';
    public string $state = 'primary';
    public ?string $label = null;
    public ?string $labelHelpText = null;
    public ?string $helperText = null;
    public ?string $placeholder = null;
    public ?string $id = null;
    public ?string $name = null;
    public ?string $value = null;
    /**
     * @var array<int, array{value: string, label: string, attr?: array<string, string>}>
     */
    public array $options = [];
    public string|bool $required = false;
    public string|bool $disabled = false;
}
