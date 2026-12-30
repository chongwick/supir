SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __js_true(value)
    case value
    when nil, false, "" then false
    when Integer, Float then value != 0 && value == value
    else true
    end
end
def __php_true(value)
    case value
    when nil, false, "", "0", [], {} then false
    when Integer, Float then value != 0
    else true
    end
end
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
def __foreign(name, *args, **named, &block)
    if SEQ_FUNCTIONS.include?(name)
        begin
            __send__(name, *args, **named)
        rescue *SEQ_TOLERATED
            nil
        end
    elsif !name.start_with?("__") && (Object.private_method_defined?(name, false) || Object.method_defined?(name, false))
        __send__(name, *args, **named, &block)
    end
end
v34 = nil
def fact_13(v15 = 5, *)
    v17 = nil
    v47 = { "k" => v17 }
    v63 = (!__php_true(v47))
    v22 = __js_try(:-, v63, [])
    v23 = fact_13(v22)
    v17 = (v22 * v23 rescue __php_op(:*, v22, v23))
    return
    return
    return v17
end
v3 = 0
v8 = (v3 % "zz" rescue __php_op(:%, v3, "zz"))
if __js_true(v8)
end
v1 = 0
while __js_true((v3 <=> 20))
    v1 = (v1 + v3 rescue __js_op(:+, v1, v3))
    v43 = 2
    v43 = (v43 + 1 rescue __num(v43) + 1)
    v27 = fact_13(6)
    if __php_true(v27)
        next
        v17 = 1
    end
    v34 = ->(v36 = nil, *) do
        v39 = (nil >> 5 rescue __js_op(:>>, nil, 5))
        if __js_true(v39)
            v41 = (v34.respond_to?(:call) ? v34.call(v36) : nil)
        end
        v33 = 0
        v33 = (v33 + v36 rescue __js_op(:+, v33, v36))
        v31 = __foreign("strlen", "builtin")
        puts(v31)
        v32 = nil
        return v32
    end
end
puts(v1)
