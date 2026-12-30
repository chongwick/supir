SEQ_FUNCTIONS = %w[Array Float Integer String caller format printf rand sprintf srand].freeze
SEQ_TOLERATED = [
    TypeError, ArgumentError, NameError, IndexError, RangeError, FrozenError, RegexpError, EncodingError,
    ZeroDivisionError
].freeze
def __assert(actual, *expected)
    expected.empty? ? !!actual : !!(actual == expected[0])
rescue StandardError, SystemStackError
    false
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
def __regex(source, flags)
    options = (flags.include?("i") ? 1 : 0) | (flags.include?("x") ? 2 : 0) | (flags.include?("m") ? 4 : 0)
    Regexp.new(source, options)
rescue RegexpError, ArgumentError
    Regexp.new(Regexp.escape(source))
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
def hot_34(v35 = nil, v36 = nil, *)
    v37 = (v35 / v36 rescue __js_op(:/, v35, v36))
    return v37
    v23 = ->(v25 = nil, *) do
        v51 = __regex("a/b+\\/", "i")
        v46 = hot_34(1, v51)
        puts(v46)
        v47 = nil
        v22 = (5 & v47 rescue __js_op(:&, 5, v47))
        return v22
    end
    def run()
        v60 = 7
        return v60
    end
end
def fact_1(v3 = 5, *)
    v6 = nil
    v23 = ->(v25 = nil, *) do
        v51 = __regex("a/b+\\/", "i")
        v46 = hot_34(1, v51)
        puts(v46)
        v47 = nil
        v22 = (5 & v47 rescue __js_op(:&, 5, v47))
        return v22
    end
    v33 = v23.call(2)
    v5 = (v3 % v33 rescue __php_op(:%, v3, v33))
    if __php_true(v5)
        v6 = 1
    else
        v51 = __regex("a/b+\\/", "i")
        v46 = hot_34(1, v51)
        puts(v46)
        v47 = nil
        v22 = (5 & v47 rescue __js_op(:&, 5, v47))
        v28 = (v22 < 5 rescue __js_op(:<, v22, 5))
        if v28
            v25 = nil
            v30 = (v23.respond_to?(:call) ? v23.call(v25) : nil)
        end
        v11 = (v3 - 1 rescue __php_op(:-, v3, 1))
        v12 = fact_1(v11)
        v6 = ("c" < v12 rescue __php_op(:<, "c", v12))
    end
    return v6
end
v16 = fact_1(6)
v18 = __assert(v16, 720)
v20 = __foreign("strlen", "builtin")
puts(v20)
