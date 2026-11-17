package showcase.mni

import top.mcfpp.annotations.MNIMacro
import top.mcfpp.mni.api.Expr
import top.mcfpp.mni.api.InlineFn
import top.mcfpp.mni.api.IntT
import top.mcfpp.mni.api.MacroContext
import top.mcfpp.mni.api.Value
import top.mcfpp.mni.api.quote

/** Kotlin 在编译期间生成 MCFPP 代码；玩家运行数据包时无需 JVM provider。 */
object ShowcaseMacros {
    @JvmStatic
    fun answerValue(): Int = 42

    @JvmStatic
    @MNIMacro(returnType = "int")
    fun answer(context: MacroContext): Expr<IntT> =
        context.quote.expression(context.types().intType()) {
            yield(literal(answerValue()))
        }

    /** normalParams 只写类型；VALUE 和 INLINE 模式由 JVM wrapper 推断。 */
    @JvmStatic
    @MNIMacro(normalParams = ["int", "int", "(int,int)->int"], returnType = "int")
    fun repeatFold(
        context: MacroContext,
        times: Value<IntT>,
        initial: Value<IntT>,
        body: InlineFn<IntT>,
    ): Expr<IntT> = context.quote.expression(context.types().intType()) {
        val index = local("index", literal(0))
        val limit = local("limit", times.value)
        val accumulator = local("accumulator", initial.value)
        whileLoop({ index.value lt limit.value }) {
            accumulator.value = inline(body, accumulator.value, index.value)
            index += 1
        }
        yield(accumulator.value)
    }
}
