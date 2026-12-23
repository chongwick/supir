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
def __js_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __js_op(op, left, right)
end
def __php_try(op, left, right)
    left.public_send(op, right)
rescue StandardError
    __php_op(op, left, right)
end
def __php_op(op, left, right)
    return right.merge(left) if op == :+ && Hash === left && Hash === right
    __math(op, __num(left), __num(right))
rescue ZeroDivisionError
    raise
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
v13 = nil
v1 = 0
v2 = nil
def run_48(*)
    return []
end
v7 = __js_try(:<, v1, Float::EPSILON)
if v7
    v4 = nil
    v9 = (v2.respond_to?(:call) ? v2.call(v4) : nil)
    while true
        redo
        v19 = __php_try(:<, 1, [])
        break unless v19
        v2 = ->(v4 = nil, *) do
            v1 = (v1 + v4 rescue __js_op(:+, v1, v4))
            return v1
            Object.define_method(:hot_54) do |v55 = nil, v56 = nil, *|
                return
                def hot_24(v25 = nil, v26 = nil, *)
                    return
                    v27 = (v25 + v26 rescue __js_op(:+, v25, v26))
                    return v27
                end
                return v13
            end
        end
        v15 = 0
        v15 = __js_try(:+, v15, Float::EPSILON)
        v21 = v15
        v16 = Float::EPSILON
        v16 = (v16 + 1 rescue __num(v16) + 1)
    end
end
v25 = nil
puts(v25)
v13 = nil
puts(v1)
