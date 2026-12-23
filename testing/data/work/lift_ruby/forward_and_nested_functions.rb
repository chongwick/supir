def __num(value)
    case value
    when Integer, Float then value
    when true then 1
    when String
        value = value[0, 64]
        value.include?(".") ? value.to_f : value.to_i
    else 0
    end
end
def __math(op, left, right)
    if %i[& | ^ << >>].include?(op)
        left = __to_i(left)
        right = __to_i(right)
        right &= 31 if op == :<< || op == :>>
    end
    left.public_send(op, right)
end
def __js_op(op, left, right)
    plain = [left, right].all? { |value| Numeric === value || value.nil? || value == true || value == false }
    return "#{left}#{right}" if op == :+ && !plain
    return false if %i[< <= > >=].include?(op) && (left.nil? || right.nil?)
    left = __num(left)
    right = __num(right)
    left = left.to_f if op == :/ || op == :% || op == :**
    __math(op, left, right)
rescue StandardError
    0
end
def __to_i(value)
    case value
    when true then 1
    when Float then value.finite? ? value.to_i : 0
    else value.respond_to?(:to_i) ? value.to_i : 0
    end
end
v2 = nil
Object.define_method(:late_1) do |v7 = nil, *v8|
    Object.define_method(:inner_9) do |*|
        v10 = (v7 + v2 rescue __js_op(:+, v7, v2))
        return v10
    end
    v12 = inner_9()
    return v12
end
v4 = late_1(1)
puts(v4)
v2 = 10
v16 = [1, 2]
v17 = v16.map(&method(:late_1))
puts(v17)
v20 = late_1(*v16)
puts(v20)
